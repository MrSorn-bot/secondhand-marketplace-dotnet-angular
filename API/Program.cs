global using Core.Entities;
global using Infrastructure;
global using Infrastructure.Data;
global using Microsoft.EntityFrameworkCore;
using API.Helpers;
using API.Middleware;
using API.Services;
using API.SignalR;
using Core.Interface;
using Core.Interfaces;
using Infrastructure.Services;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);

// รหัสผ่านและคีย์ลับอยู่ใน appsettings.Secrets.json (ไม่ขึ้น git) ดูตัวอย่างที่ appsettings.Secrets.example.json
builder.Configuration
    .AddJsonFile("appsettings.Secrets.json", optional: true, reloadOnChange: true)
    .AddJsonFile($"appsettings.{builder.Environment.EnvironmentName}.Secrets.json", optional: true, reloadOnChange: true)
    .AddEnvironmentVariables();

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<StoreContext>(opt =>
{
    opt.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"));
});

builder.Services.AddCors();
builder.Services.AddAuthentication();
builder.Services.AddAuthorization();
builder.Services.AddIdentityApiEndpoints<AppUser>()
    .AddRoles<IdentityRole>()
    .AddEntityFrameworkStores<StoreContext>()
    .AddSignInManager<CustomSignInManager>(); // ⭐️ เพิ่มบรรทัดนี้ต่อท้ายเข้าไปครับ
builder.Services.AddSignalR();

builder.Services.AddAutoMapper(config =>
{
    config.AddProfile<MappingProfiles>();
});

builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();
// ในไฟล์ Program.cs
builder.Services.AddScoped<IFileUpload, FileUpload>();
builder.Services.AddScoped<IPaymentService, PaymentService>();
builder.Services.AddScoped< PdfService>();

var app = builder.Build();
// path base และ origin ที่อนุญาต ตั้งใน appsettings.json (App:PathBase, App:AllowedOrigins)
var pathBase = app.Configuration["App:PathBase"];
if (!string.IsNullOrWhiteSpace(pathBase)) app.UsePathBase(pathBase);
var allowedOrigins = app.Configuration.GetSection("App:AllowedOrigins").Get<string[]>() ?? [];
// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

//app.UseHttpsRedirection();
app.UseMiddleware<ExceptionMiddleware>();
app.UseCors(x => x
    .AllowAnyHeader()
    .AllowAnyMethod()
    .AllowCredentials()
  .WithOrigins(allowedOrigins));


app.UseAuthentication();
app.UseAuthorization();

app.UseDefaultFiles();
// ให้เสิร์ฟรูป .avif ได้ (ค่าเริ่มต้นของ static files ไม่รู้จักนามสกุลนี้ จึงตอบ 404)
var contentTypes = new Microsoft.AspNetCore.StaticFiles.FileExtensionContentTypeProvider();
contentTypes.Mappings[".avif"] = "image/avif";
app.UseStaticFiles(new StaticFileOptions { ContentTypeProvider = contentTypes });
app.UseStaticFiles(new StaticFileOptions
{
    FileProvider = new PhysicalFileProvider(
        //Path.Combine(builder.Environment.ContentRootPath, "wwwroot", "myshop")),
        Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "myshop")),
    RequestPath = ""
});
app.MapControllers();
app.MapGroup("api").MapIdentityApi<AppUser>();
app.MapHub<NotificationHub>("/hub/notifications");
app.MapHub<ChatHub>("/hub/chat");
app.MapFallbackToController("Index", "Fallback");


// ⭐️ 1. ดึง scope ออกมาไว้ข้างนอก try เพื่อให้ catch มองเห็นด้วย
using var scope = app.Services.CreateScope();
var services = scope.ServiceProvider;

try
{
    var context = services.GetRequiredService<StoreContext>();
    var userManager = services.GetRequiredService<UserManager<AppUser>>();

    // ดึง loggerFactory เพื่อส่งเข้าไปใน SeedAsync
    var loggerFactory = services.GetRequiredService<ILoggerFactory>();

    await context.Database.MigrateAsync();
    await StoreContextSeed.SeedAsync(context, userManager, loggerFactory, app.Configuration["SeedAdmin:Password"]);
}
catch (Exception e)
{
    Console.WriteLine(e);

    // ⭐️ 2. ในบล็อก catch ให้ดึง Logger จาก services แทนการใช้ loggerFactory จากใน try
    var logger = services.GetRequiredService<ILogger<Program>>();
    logger.LogError(e, "เกิดข้อผิดพลาดในการทำ Migration หรือ Seeding");
}

app.Run();
