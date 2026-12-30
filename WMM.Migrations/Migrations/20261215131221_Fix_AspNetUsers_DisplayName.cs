using Microsoft.AspNetCore.Components.Forms;
using Microsoft.EntityFrameworkCore.Metadata.Internal;
using Microsoft.EntityFrameworkCore.Migrations;
using Org.BouncyCastle.Utilities;

#nullable disable

namespace WMM.Migrations.Migrations;

/// <inheritdoc />
public partial class _20261215131221_Fix_AspNetUsers_DisplayName : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.Sql("ALTER TABLE AspNetUsers DROP COLUMN DisplayName;");
        migrationBuilder.Sql("ALTER TABLE AspNetUsers ADD COLUMN DisplayName TEXT GENERATED ALWAYS AS(TRIM(COALESCE(FirstName, '') || ' ' || COALESCE(LastName, ''))) VIRTUAL;");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AlterColumn<string>(
            name: "DisplayName",
            table: "AspNetUsers",
            type: "TEXT",
            nullable: true,
            computedColumnSql: "COALESCE(FirstName, '') + (CASE WHEN FirstName IS NULL AND LastName IS NULL THEN '' ELSE ' ' END) + COALESCE([LastName],'')",
            stored: true,
            oldClrType: typeof(string),
            oldType: "TEXT",
            oldNullable: true,
            oldComputedColumnSql: "TRIM(COALESCE(FirstName, '') || ' ' || COALESCE(LastName, '')))",
            oldStored: true);
    }
}
