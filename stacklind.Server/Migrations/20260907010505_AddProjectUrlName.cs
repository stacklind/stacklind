using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace stacklind.Server.Migrations
{
    /// <inheritdoc />
    public partial class AddProjectUrlName : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "UrlName",
                table: "Projects",
                type: "character varying(120)",
                maxLength: 120,
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateIndex(
                name: "IX_Projects_UrlName",
                table: "Projects",
                column: "UrlName",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Projects_UrlName",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "UrlName",
                table: "Projects");
        }
    }
}
