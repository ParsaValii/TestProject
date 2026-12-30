using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WMM.Migrations.Migrations;

/// <inheritdoc />
public partial class _20261220183451_AddStockThreshold : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "StockThreshold",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                ProductId = table.Column<int>(type: "INTEGER", nullable: false),
                DepotId = table.Column<int>(type: "INTEGER", nullable: true),
                ReceiverId = table.Column<string>(type: "TEXT", nullable: false),
                MinAmount = table.Column<double>(type: "REAL", nullable: false),
                CreationEventId = table.Column<int>(type: "INTEGER", nullable: true),
                LifeCycle = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_StockThreshold", x => x.Id);
                table.ForeignKey(
                    name: "FK_StockThreshold_AspNetUsers_ReceiverId",
                    column: x => x.ReceiverId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_StockThreshold_Place_DepotId",
                    column: x => x.DepotId,
                    principalTable: "Place",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_StockThreshold_Product_ProductId",
                    column: x => x.ProductId,
                    principalTable: "Product",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "StockThresholdEvent",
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
                table.PrimaryKey("PK_StockThresholdEvent", x => x.Id);
                table.ForeignKey(
                    name: "FK_StockThresholdEvent_AspNetUsers_CreatorId",
                    column: x => x.CreatorId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_StockThresholdEvent_PermissionDelegation_PermissionDelegationId",
                    column: x => x.PermissionDelegationId,
                    principalTable: "PermissionDelegation",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_StockThresholdEvent_StockThreshold_TargetId",
                    column: x => x.TargetId,
                    principalTable: "StockThreshold",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateIndex(
            name: "IX_StockThreshold_CreationEventId",
            table: "StockThreshold",
            column: "CreationEventId");

        migrationBuilder.CreateIndex(
            name: "IX_StockThreshold_DepotId",
            table: "StockThreshold",
            column: "DepotId");

        migrationBuilder.CreateIndex(
            name: "IX_StockThreshold_ProductId",
            table: "StockThreshold",
            column: "ProductId");

        migrationBuilder.CreateIndex(
            name: "IX_StockThreshold_ReceiverId",
            table: "StockThreshold",
            column: "ReceiverId");

        migrationBuilder.CreateIndex(
            name: "IX_StockThresholdEvent_CreatorId",
            table: "StockThresholdEvent",
            column: "CreatorId");

        migrationBuilder.CreateIndex(
            name: "IX_StockThresholdEvent_PermissionDelegationId",
            table: "StockThresholdEvent",
            column: "PermissionDelegationId");

        migrationBuilder.CreateIndex(
            name: "IX_StockThresholdEvent_TargetId",
            table: "StockThresholdEvent",
            column: "TargetId");

        migrationBuilder.AddForeignKey(
            name: "FK_StockThreshold_StockThresholdEvent_CreationEventId",
            table: "StockThreshold",
            column: "CreationEventId",
            principalTable: "StockThresholdEvent",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_StockThreshold_StockThresholdEvent_CreationEventId",
            table: "StockThreshold");

        migrationBuilder.DropTable(
            name: "StockThresholdEvent");

        migrationBuilder.DropTable(
            name: "StockThreshold");
    }
}
