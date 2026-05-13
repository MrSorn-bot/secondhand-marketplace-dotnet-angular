using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class updateAdress2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "ReceiverName",
                table: "UserAddresses",
                type: "nvarchar(max)",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AddColumn<int>(
                name: "ShopAddressId",
                table: "Shops",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ShopPhoneNumber",
                table: "Shops",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Status",
                table: "Shops",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateIndex(
                name: "IX_Shops_ShopAddressId",
                table: "Shops",
                column: "ShopAddressId");

            migrationBuilder.AddForeignKey(
                name: "FK_Shops_UserAddresses_ShopAddressId",
                table: "Shops",
                column: "ShopAddressId",
                principalTable: "UserAddresses",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Shops_UserAddresses_ShopAddressId",
                table: "Shops");

            migrationBuilder.DropIndex(
                name: "IX_Shops_ShopAddressId",
                table: "Shops");

            migrationBuilder.DropColumn(
                name: "ShopAddressId",
                table: "Shops");

            migrationBuilder.DropColumn(
                name: "ShopPhoneNumber",
                table: "Shops");

            migrationBuilder.DropColumn(
                name: "Status",
                table: "Shops");

            migrationBuilder.AlterColumn<string>(
                name: "ReceiverName",
                table: "UserAddresses",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldNullable: true);
        }
    }
}
