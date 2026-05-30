using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class chatsss2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "ExchangeRequestId",
                table: "Chats",
                type: "int",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Chats_ExchangeRequestId",
                table: "Chats",
                column: "ExchangeRequestId");

            migrationBuilder.AddForeignKey(
                name: "FK_Chats_ExchangeRequests_ExchangeRequestId",
                table: "Chats",
                column: "ExchangeRequestId",
                principalTable: "ExchangeRequests",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Chats_ExchangeRequests_ExchangeRequestId",
                table: "Chats");

            migrationBuilder.DropIndex(
                name: "IX_Chats_ExchangeRequestId",
                table: "Chats");

            migrationBuilder.DropColumn(
                name: "ExchangeRequestId",
                table: "Chats");
        }
    }
}
