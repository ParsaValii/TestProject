using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WMM.Migrations.Migrations;

/// <inheritdoc />
public partial class _20261220182602_AddUnitOfMeasure : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.RenameColumn(
            name: "MeasurementUnit",
            table: "Product",
            newName: "UnitOfMeasureId");

        migrationBuilder.CreateTable(
            name: "UnitOfMeasure",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Name = table.Column<string>(type: "TEXT", nullable: false),
                CreationEventId = table.Column<int>(type: "INTEGER", nullable: true),
                LifeCycle = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_UnitOfMeasure", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "UnitOfMeasureEvent",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                OfficeAction = table.Column<int>(type: "INTEGER", nullable: false),
                Description = table.Column<string>(type: "TEXT", nullable: true),
                CreatorId = table.Column<string>(type: "TEXT", nullable: false),
                CreatorRoleName = table.Column<int>(type: "INTEGER", nullable: false),
                CreationTime = table.Column<DateTime>(type: "TEXT", nullable: false),
                TargetId = table.Column<int>(type: "INTEGER", nullable: false),
                FromLifeCycle = table.Column<int>(type: "INTEGER", nullable: false),
                NewLifeCycle = table.Column<int>(type: "INTEGER", nullable: false),
                ChangeLog = table.Column<string>(type: "TEXT", nullable: true),
                IsBySystem = table.Column<bool>(type: "INTEGER", nullable: false),
                CreatorIp = table.Column<string>(type: "TEXT", nullable: true),
                PermisionDelegationsJson = table.Column<string>(type: "TEXT", nullable: true),
                PermissionDelegationId = table.Column<int>(type: "INTEGER", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_UnitOfMeasureEvent", x => x.Id);
                table.ForeignKey(
                    name: "FK_UnitOfMeasureEvent_AspNetUsers_CreatorId",
                    column: x => x.CreatorId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_UnitOfMeasureEvent_PermissionDelegation_PermissionDelegationId",
                    column: x => x.PermissionDelegationId,
                    principalTable: "PermissionDelegation",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_UnitOfMeasureEvent_UnitOfMeasure_TargetId",
                    column: x => x.TargetId,
                    principalTable: "UnitOfMeasure",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.InsertData(
            table: "UnitOfMeasure",
            columns: new[] { "Id", "Name", "LifeCycle" },
            values: new object[,]
            {
                { 1, "عدد", 1 },
                { 2, "کیلوگرم", 1 },
                { 3, "متر", 1 },
                { 4, "لیتر", 1 },
                { 5, "تعیین نشده", 2 },
            });

        migrationBuilder.Sql(
            "UPDATE \"Product\" SET \"UnitOfMeasureId\" = 5 WHERE \"UnitOfMeasureId\" = 0;");

        migrationBuilder.CreateIndex(
            name: "IX_Product_UnitOfMeasureId",
            table: "Product",
            column: "UnitOfMeasureId");

        migrationBuilder.CreateIndex(
            name: "IX_UnitOfMeasure_CreationEventId",
            table: "UnitOfMeasure",
            column: "CreationEventId");

        migrationBuilder.CreateIndex(
            name: "IX_UnitOfMeasure_Name",
            table: "UnitOfMeasure",
            column: "Name",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_UnitOfMeasureEvent_CreatorId",
            table: "UnitOfMeasureEvent",
            column: "CreatorId");

        migrationBuilder.CreateIndex(
            name: "IX_UnitOfMeasureEvent_PermissionDelegationId",
            table: "UnitOfMeasureEvent",
            column: "PermissionDelegationId");

        migrationBuilder.CreateIndex(
            name: "IX_UnitOfMeasureEvent_TargetId",
            table: "UnitOfMeasureEvent",
            column: "TargetId");

        migrationBuilder.AddForeignKey(
            name: "FK_Product_UnitOfMeasure_UnitOfMeasureId",
            table: "Product",
            column: "UnitOfMeasureId",
            principalTable: "UnitOfMeasure",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_UnitOfMeasure_UnitOfMeasureEvent_CreationEventId",
            table: "UnitOfMeasure",
            column: "CreationEventId",
            principalTable: "UnitOfMeasureEvent",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.Sql(
            "UPDATE \"Product\" SET \"UnitOfMeasureId\" = 0 WHERE \"UnitOfMeasureId\" = 5;");

        migrationBuilder.DropForeignKey(
            name: "FK_Product_UnitOfMeasure_UnitOfMeasureId",
            table: "Product");

        migrationBuilder.DropForeignKey(
            name: "FK_UnitOfMeasure_UnitOfMeasureEvent_CreationEventId",
            table: "UnitOfMeasure");

        migrationBuilder.DropTable(
            name: "UnitOfMeasureEvent");

        migrationBuilder.DropTable(
            name: "UnitOfMeasure");

        migrationBuilder.DropIndex(
            name: "IX_Product_UnitOfMeasureId",
            table: "Product");

        migrationBuilder.RenameColumn(
            name: "UnitOfMeasureId",
            table: "Product",
            newName: "MeasurementUnit");
    }
}
