using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WMM.Migrations.Migrations;

/// <inheritdoc />
public partial class _20261215125648_InitialMigration : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "AspNetRoles",
            columns: table => new
            {
                Id = table.Column<string>(type: "TEXT", nullable: false),
                Name = table.Column<string>(type: "TEXT", maxLength: 256, nullable: true),
                NormalizedName = table.Column<string>(type: "TEXT", maxLength: 256, nullable: true),
                ConcurrencyStamp = table.Column<string>(type: "TEXT", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_AspNetRoles", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "Card",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Name = table.Column<string>(type: "TEXT", nullable: false),
                ColumnSize = table.Column<int>(type: "INTEGER", nullable: true),
                Order = table.Column<int>(type: "INTEGER", nullable: true),
                FontSize = table.Column<int>(type: "INTEGER", nullable: true),
                Container = table.Column<string>(type: "TEXT", nullable: true),
                UserId = table.Column<string>(type: "TEXT", nullable: true),
                InitialIsFolded = table.Column<bool>(type: "INTEGER", nullable: true),
                Icon = table.Column<string>(type: "TEXT", nullable: true),
                Discriminator = table.Column<string>(type: "TEXT", maxLength: 13, nullable: false),
                RowSelector = table.Column<string>(type: "TEXT", nullable: true),
                ColumnSelector = table.Column<string>(type: "TEXT", nullable: true),
                UIClass = table.Column<string>(type: "TEXT", nullable: true),
                RowSeperated = table.Column<bool>(type: "INTEGER", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Card", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "DbVariable",
            columns: table => new
            {
                Key = table.Column<string>(type: "TEXT", nullable: false),
                IntValue = table.Column<int>(type: "INTEGER", nullable: true),
                StringValue = table.Column<string>(type: "TEXT", nullable: true),
                BoolValue = table.Column<bool>(type: "INTEGER", nullable: false),
                DateTimeValue = table.Column<DateTime>(type: "TEXT", nullable: true),
                ULongValue = table.Column<ulong>(type: "INTEGER", nullable: true),
                DoubleValue = table.Column<double>(type: "REAL", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_DbVariable", x => x.Key);
            });

        migrationBuilder.CreateTable(
            name: "IntroductionTour",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Title = table.Column<string>(type: "TEXT", nullable: true),
                Description = table.Column<string>(type: "TEXT", nullable: true),
                Order = table.Column<int>(type: "INTEGER", nullable: false),
                Steps = table.Column<string>(type: "TEXT", nullable: true),
                FeatureName = table.Column<string>(type: "TEXT", nullable: true),
                IsShortCutKeyEnable = table.Column<bool>(type: "INTEGER", nullable: false),
                JsStartCondition = table.Column<string>(type: "TEXT", nullable: true),
                StartConditionDescription = table.Column<string>(type: "TEXT", nullable: true),
                LifeCycle = table.Column<int>(type: "INTEGER", nullable: false),
                IsHint = table.Column<bool>(type: "INTEGER", nullable: false),
                PermissionName = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_IntroductionTour", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "StoredTSQLAnomalyPattern",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                GUID = table.Column<string>(type: "TEXT", maxLength: 50, nullable: false),
                Name = table.Column<string>(type: "TEXT", nullable: false),
                Version = table.Column<int>(type: "INTEGER", nullable: false),
                TSQL = table.Column<string>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_StoredTSQLAnomalyPattern", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "AspNetRoleClaims",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                RoleId = table.Column<string>(type: "TEXT", nullable: false),
                ClaimType = table.Column<string>(type: "TEXT", nullable: true),
                ClaimValue = table.Column<string>(type: "TEXT", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_AspNetRoleClaims", x => x.Id);
                table.ForeignKey(
                    name: "FK_AspNetRoleClaims_AspNetRoles_RoleId",
                    column: x => x.RoleId,
                    principalTable: "AspNetRoles",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "AnomalyItem",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                DetectedItemId = table.Column<string>(type: "TEXT", maxLength: 50, nullable: false),
                ColumnsString = table.Column<string>(type: "TEXT", nullable: true),
                IsChecked = table.Column<bool>(type: "INTEGER", nullable: false),
                IsFalseAlarm = table.Column<bool>(type: "INTEGER", nullable: false),
                StoredAnomalyDetectionResultId = table.Column<int>(type: "INTEGER", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_AnomalyItem", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "AspNetUserClaims",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                UserId = table.Column<string>(type: "TEXT", nullable: false),
                ClaimType = table.Column<string>(type: "TEXT", nullable: true),
                ClaimValue = table.Column<string>(type: "TEXT", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_AspNetUserClaims", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "AspNetUserLogins",
            columns: table => new
            {
                LoginProvider = table.Column<string>(type: "TEXT", nullable: false),
                ProviderKey = table.Column<string>(type: "TEXT", nullable: false),
                ProviderDisplayName = table.Column<string>(type: "TEXT", nullable: true),
                UserId = table.Column<string>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_AspNetUserLogins", x => new { x.LoginProvider, x.ProviderKey });
            });

        migrationBuilder.CreateTable(
            name: "AspNetUserRoles",
            columns: table => new
            {
                UserId = table.Column<string>(type: "TEXT", nullable: false),
                RoleId = table.Column<string>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_AspNetUserRoles", x => new { x.UserId, x.RoleId });
                table.ForeignKey(
                    name: "FK_AspNetUserRoles_AspNetRoles_RoleId",
                    column: x => x.RoleId,
                    principalTable: "AspNetRoles",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "AspNetUsers",
            columns: table => new
            {
                Id = table.Column<string>(type: "TEXT", nullable: false),
                PasswordExpirationTime = table.Column<DateTime>(type: "TEXT", nullable: true),
                HasTemporaryPassword = table.Column<bool>(type: "INTEGER", nullable: false),
                HasTwoStepSmsAuthentication = table.Column<bool>(type: "INTEGER", nullable: false),
                IsInTwoStepSmsAuthenticationState = table.Column<bool>(type: "INTEGER", nullable: false),
                Theme = table.Column<int>(type: "INTEGER", nullable: false),
                TopbarBackground = table.Column<string>(type: "TEXT", nullable: true),
                SidebarBackground = table.Column<string>(type: "TEXT", nullable: true),
                IsSidBarMinimized = table.Column<bool>(type: "INTEGER", nullable: true),
                IsDarkTheme = table.Column<bool>(type: "INTEGER", nullable: false),
                RolesString = table.Column<string>(type: "TEXT", nullable: true),
                ValidIpAddressToAccess = table.Column<string>(type: "TEXT", nullable: true),
                AvatarId = table.Column<int>(type: "INTEGER", nullable: true),
                DisplayName = table.Column<string>(type: "TEXT", nullable: true, computedColumnSql: "COALESCE(FirstName, '') + (CASE WHEN FirstName IS NULL AND LastName IS NULL THEN '' ELSE ' ' END) + COALESCE([LastName],'')", stored: true),
                InforceTokenVerification = table.Column<bool>(type: "INTEGER", nullable: false),
                IsDeleted = table.Column<bool>(type: "INTEGER", nullable: false),
                FontSize = table.Column<float>(type: "REAL", nullable: false),
                UIClass = table.Column<string>(type: "TEXT", nullable: true),
                HomePagePermissionNameNumber = table.Column<int>(type: "INTEGER", nullable: true),
                IsEmployee = table.Column<bool>(type: "INTEGER", nullable: false),
                AutoReadingMode = table.Column<bool>(type: "INTEGER", nullable: true),
                ReadingModeDontAutoCollapseCards = table.Column<bool>(type: "INTEGER", nullable: true),
                LastPermissionDelegationUpdateTime = table.Column<DateTime>(type: "TEXT", nullable: true),
                CreationTime = table.Column<DateTime>(type: "TEXT", nullable: false, defaultValueSql: "GETUTCDATE()"),
                Discriminator = table.Column<string>(type: "TEXT", maxLength: 21, nullable: false),
                LifeCycle = table.Column<int>(type: "INTEGER", nullable: true),
                Address = table.Column<string>(type: "TEXT", maxLength: 200, nullable: true),
                CreationEventId = table.Column<int>(type: "INTEGER", nullable: true),
                Country = table.Column<int>(type: "INTEGER", nullable: true),
                Province = table.Column<string>(type: "TEXT", nullable: true),
                City = table.Column<string>(type: "TEXT", nullable: true),
                PostalCode = table.Column<string>(type: "TEXT", maxLength: 10, nullable: true),
                LandlinePhoneNumber = table.Column<string>(type: "TEXT", nullable: true),
                DisplayId = table.Column<string>(type: "TEXT", nullable: true, computedColumnSql: "NationalCode", stored: true),
                CreationType = table.Column<int>(type: "INTEGER", nullable: true),
                CreatorId = table.Column<string>(type: "TEXT", nullable: true),
                EconomicNumber = table.Column<string>(type: "TEXT", maxLength: 12, nullable: true),
                FirstName = table.Column<string>(type: "TEXT", maxLength: 50, nullable: true),
                LastName = table.Column<string>(type: "TEXT", maxLength: 100, nullable: true),
                FatherName = table.Column<string>(type: "TEXT", maxLength: 50, nullable: true),
                NationalCode = table.Column<string>(type: "TEXT", maxLength: 10, nullable: true),
                IsIranian = table.Column<bool>(type: "INTEGER", nullable: true),
                BirthCertificateNumber = table.Column<string>(type: "TEXT", nullable: true),
                BirthCertificateIssuePlace = table.Column<string>(type: "TEXT", nullable: true),
                BirthDate = table.Column<DateTime>(type: "TEXT", nullable: true),
                Gender = table.Column<int>(type: "INTEGER", nullable: true),
                UserName = table.Column<string>(type: "TEXT", maxLength: 256, nullable: true),
                NormalizedUserName = table.Column<string>(type: "TEXT", maxLength: 256, nullable: true),
                Email = table.Column<string>(type: "TEXT", maxLength: 256, nullable: true),
                NormalizedEmail = table.Column<string>(type: "TEXT", maxLength: 256, nullable: true),
                EmailConfirmed = table.Column<bool>(type: "INTEGER", nullable: false),
                PasswordHash = table.Column<string>(type: "TEXT", nullable: true),
                SecurityStamp = table.Column<string>(type: "TEXT", nullable: true),
                ConcurrencyStamp = table.Column<string>(type: "TEXT", nullable: true),
                PhoneNumber = table.Column<string>(type: "TEXT", nullable: true),
                PhoneNumberConfirmed = table.Column<bool>(type: "INTEGER", nullable: false),
                TwoFactorEnabled = table.Column<bool>(type: "INTEGER", nullable: false),
                LockoutEnd = table.Column<DateTimeOffset>(type: "TEXT", nullable: true),
                LockoutEnabled = table.Column<bool>(type: "INTEGER", nullable: false),
                AccessFailedCount = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_AspNetUsers", x => x.Id);
                table.ForeignKey(
                    name: "FK_AspNetUsers_AspNetUsers_CreatorId",
                    column: x => x.CreatorId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "AspNetUserTokens",
            columns: table => new
            {
                UserId = table.Column<string>(type: "TEXT", nullable: false),
                LoginProvider = table.Column<string>(type: "TEXT", nullable: false),
                Name = table.Column<string>(type: "TEXT", nullable: false),
                Value = table.Column<string>(type: "TEXT", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_AspNetUserTokens", x => new { x.UserId, x.LoginProvider, x.Name });
                table.ForeignKey(
                    name: "FK_AspNetUserTokens_AspNetUsers_UserId",
                    column: x => x.UserId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "ChatSession",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                User1Id = table.Column<string>(type: "TEXT", nullable: false),
                User2Id = table.Column<string>(type: "TEXT", nullable: false),
                FeedbackScore = table.Column<int>(type: "INTEGER", nullable: true),
                FeedbackDescription = table.Column<string>(type: "TEXT", nullable: true),
                ReopenedFromChatSessionId = table.Column<int>(type: "INTEGER", nullable: true),
                StoredIsActive = table.Column<bool>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_ChatSession", x => x.Id);
                table.ForeignKey(
                    name: "FK_ChatSession_AspNetUsers_User1Id",
                    column: x => x.User1Id,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_ChatSession_AspNetUsers_User2Id",
                    column: x => x.User2Id,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_ChatSession_ChatSession_ReopenedFromChatSessionId",
                    column: x => x.ReopenedFromChatSessionId,
                    principalTable: "ChatSession",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "FailedLoginTry",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                UserId = table.Column<string>(type: "TEXT", nullable: true),
                UserName = table.Column<string>(type: "TEXT", nullable: false),
                Time = table.Column<DateTime>(type: "TEXT", nullable: false),
                Type = table.Column<int>(type: "INTEGER", nullable: false),
                IP = table.Column<string>(type: "TEXT", nullable: true),
                Device = table.Column<int>(type: "INTEGER", nullable: false),
                PlatformName = table.Column<int>(type: "INTEGER", nullable: false),
                PlatformProcessor = table.Column<int>(type: "INTEGER", nullable: false),
                PlatformVersion = table.Column<string>(type: "TEXT", nullable: true),
                Browser = table.Column<int>(type: "INTEGER", nullable: false),
                BrowserVersion = table.Column<string>(type: "TEXT", nullable: true),
                Engine = table.Column<int>(type: "INTEGER", nullable: false),
                EngineVersion = table.Column<string>(type: "TEXT", nullable: true),
                IsCrawler = table.Column<bool>(type: "INTEGER", nullable: false),
                CrawlerName = table.Column<int>(type: "INTEGER", nullable: false),
                CrawlerVersion = table.Column<string>(type: "TEXT", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_FailedLoginTry", x => x.Id);
                table.ForeignKey(
                    name: "FK_FailedLoginTry_AspNetUsers_UserId",
                    column: x => x.UserId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "FrequentText",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Text = table.Column<string>(type: "TEXT", nullable: false),
                PureText = table.Column<string>(type: "TEXT", nullable: true),
                UserId = table.Column<string>(type: "TEXT", nullable: true),
                IsActive = table.Column<bool>(type: "INTEGER", nullable: false),
                PermissionName = table.Column<int>(type: "INTEGER", nullable: false),
                UserIdOrPermissionName = table.Column<string>(type: "TEXT", nullable: false, computedColumnSql: "COALESCE(cast([UserId] as nvarchar),cast([PermissionName] as nvarchar))", stored: true),
                Field = table.Column<string>(type: "TEXT", nullable: true),
                UsagesCount = table.Column<int>(type: "INTEGER", nullable: false),
                CreationType = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_FrequentText", x => x.Id);
                table.ForeignKey(
                    name: "FK_FrequentText_AspNetUsers_UserId",
                    column: x => x.UserId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "IntroductionTourSeen",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                UserId = table.Column<string>(type: "TEXT", nullable: true),
                IntroductionTourId = table.Column<int>(type: "INTEGER", nullable: false),
                SeenDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                SeenStatus = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_IntroductionTourSeen", x => x.Id);
                table.ForeignKey(
                    name: "FK_IntroductionTourSeen_AspNetUsers_UserId",
                    column: x => x.UserId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_IntroductionTourSeen_IntroductionTour_IntroductionTourId",
                    column: x => x.IntroductionTourId,
                    principalTable: "IntroductionTour",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "OfficeDocument",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                OwnerId = table.Column<string>(type: "TEXT", nullable: false),
                Content = table.Column<string>(type: "TEXT", maxLength: 2147483647, nullable: true),
                ProvidedTime = table.Column<DateTime>(type: "TEXT", nullable: false),
                LetterNumber = table.Column<string>(type: "TEXT", nullable: true),
                LetterDate = table.Column<DateTime>(type: "TEXT", nullable: true),
                DisplayName = table.Column<string>(type: "TEXT", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_OfficeDocument", x => x.Id);
                table.ForeignKey(
                    name: "FK_OfficeDocument_AspNetUsers_OwnerId",
                    column: x => x.OwnerId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "PermissionDelegation",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                DelegateFromId = table.Column<string>(type: "TEXT", nullable: false),
                DelegateToId = table.Column<string>(type: "TEXT", nullable: false),
                PermissionName = table.Column<int>(type: "INTEGER", nullable: false),
                CreationDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                StartDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                ExpirationDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                Description = table.Column<string>(type: "TEXT", nullable: true),
                LifeCycle = table.Column<int>(type: "INTEGER", nullable: false),
                CanBeChained = table.Column<bool>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_PermissionDelegation", x => x.Id);
                table.ForeignKey(
                    name: "FK_PermissionDelegation_AspNetUsers_DelegateFromId",
                    column: x => x.DelegateFromId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_PermissionDelegation_AspNetUsers_DelegateToId",
                    column: x => x.DelegateToId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "PermissionSettings",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Permission = table.Column<int>(type: "INTEGER", nullable: false),
                UserId = table.Column<string>(type: "TEXT", nullable: false),
                IsEllipsised = table.Column<bool>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_PermissionSettings", x => x.Id);
                table.ForeignKey(
                    name: "FK_PermissionSettings_AspNetUsers_UserId",
                    column: x => x.UserId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Sms",
            columns: table => new
            {
                Id = table.Column<long>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                PhoneNumber = table.Column<string>(type: "TEXT", nullable: true),
                Message = table.Column<string>(type: "TEXT", nullable: false),
                Param1 = table.Column<string>(type: "TEXT", nullable: true),
                Param2 = table.Column<string>(type: "TEXT", nullable: true),
                Param3 = table.Column<string>(type: "TEXT", nullable: true),
                Param4 = table.Column<string>(type: "TEXT", nullable: true),
                MaxTry = table.Column<int>(type: "INTEGER", nullable: false),
                TryCount = table.Column<int>(type: "INTEGER", nullable: false),
                TryInterval = table.Column<int>(type: "INTEGER", nullable: false),
                DeliveredTime = table.Column<DateTime>(type: "TEXT", nullable: true),
                LifeCycle = table.Column<int>(type: "INTEGER", nullable: false),
                Cause = table.Column<string>(type: "TEXT", nullable: true),
                CreatedTime = table.Column<DateTime>(type: "TEXT", nullable: false),
                LastTryTime = table.Column<DateTime>(type: "TEXT", nullable: false),
                RecipentId = table.Column<string>(type: "TEXT", nullable: true),
                LastResponseCode = table.Column<long>(type: "INTEGER", nullable: false),
                SendOnlyInWorkingTime = table.Column<bool>(type: "INTEGER", nullable: false),
                SendAtTime = table.Column<DateTime>(type: "TEXT", nullable: true),
                Discriminator = table.Column<string>(type: "TEXT", maxLength: 8, nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Sms", x => x.Id);
                table.ForeignKey(
                    name: "FK_Sms_AspNetUsers_RecipentId",
                    column: x => x.RecipentId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "SparseModeSetting",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                UserId = table.Column<string>(type: "TEXT", maxLength: 450, nullable: false),
                WorkspaceName = table.Column<string>(type: "TEXT", nullable: false),
                SparseModeKey = table.Column<string>(type: "TEXT", nullable: false),
                IsOmitted = table.Column<bool>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_SparseModeSetting", x => x.Id);
                table.ForeignKey(
                    name: "FK_SparseModeSetting_AspNetUsers_UserId",
                    column: x => x.UserId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "StoredAnomalyDetectionResult",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                AnomalyGUID = table.Column<string>(type: "TEXT", maxLength: 50, nullable: false),
                AnomalyName = table.Column<string>(type: "TEXT", nullable: false),
                AnomalyVersion = table.Column<int>(type: "INTEGER", nullable: false),
                StartTime = table.Column<DateTime>(type: "TEXT", nullable: false),
                FinishTime = table.Column<DateTime>(type: "TEXT", nullable: false),
                TriggeredById = table.Column<string>(type: "TEXT", nullable: true),
                IsChecked = table.Column<bool>(type: "INTEGER", nullable: false),
                DisplayName = table.Column<string>(type: "TEXT", nullable: true),
                AnomaliesCount = table.Column<int>(type: "INTEGER", nullable: false),
                HeadersString = table.Column<string>(type: "TEXT", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_StoredAnomalyDetectionResult", x => x.Id);
                table.ForeignKey(
                    name: "FK_StoredAnomalyDetectionResult_AspNetUsers_TriggeredById",
                    column: x => x.TriggeredById,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Tab",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Container = table.Column<string>(type: "TEXT", nullable: false),
                UserId = table.Column<string>(type: "TEXT", nullable: false),
                Name = table.Column<string>(type: "TEXT", nullable: true),
                Header = table.Column<string>(type: "TEXT", nullable: true),
                Order = table.Column<int>(type: "INTEGER", nullable: true),
                Sense = table.Column<int>(type: "INTEGER", nullable: false),
                Icon = table.Column<string>(type: "TEXT", nullable: true),
                IsDefault = table.Column<bool>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Tab", x => x.Id);
                table.ForeignKey(
                    name: "FK_Tab_AspNetUsers_UserId",
                    column: x => x.UserId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "OfficeByteFile",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Content = table.Column<byte[]>(type: "BLOB", nullable: false),
                Order = table.Column<int>(type: "INTEGER", nullable: true),
                NumberOfPages = table.Column<int>(type: "INTEGER", nullable: true),
                DocumentId = table.Column<int>(type: "INTEGER", nullable: true),
                FileName = table.Column<string>(type: "TEXT", nullable: true),
                Extension = table.Column<string>(type: "TEXT", nullable: true),
                Discriminator = table.Column<string>(type: "TEXT", maxLength: 21, nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_OfficeByteFile", x => x.Id);
                table.ForeignKey(
                    name: "FK_OfficeByteFile_OfficeDocument_DocumentId",
                    column: x => x.DocumentId,
                    principalTable: "OfficeDocument",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "IntroductionTourEvent",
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
                table.PrimaryKey("PK_IntroductionTourEvent", x => x.Id);
                table.ForeignKey(
                    name: "FK_IntroductionTourEvent_AspNetUsers_CreatorId",
                    column: x => x.CreatorId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_IntroductionTourEvent_IntroductionTour_TargetId",
                    column: x => x.TargetId,
                    principalTable: "IntroductionTour",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_IntroductionTourEvent_PermissionDelegation_PermissionDelegationId",
                    column: x => x.PermissionDelegationId,
                    principalTable: "PermissionDelegation",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "PermissionDelegationEvent",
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
                table.PrimaryKey("PK_PermissionDelegationEvent", x => x.Id);
                table.ForeignKey(
                    name: "FK_PermissionDelegationEvent_AspNetUsers_CreatorId",
                    column: x => x.CreatorId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_PermissionDelegationEvent_PermissionDelegation_PermissionDelegationId",
                    column: x => x.PermissionDelegationId,
                    principalTable: "PermissionDelegation",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_PermissionDelegationEvent_PermissionDelegation_TargetId",
                    column: x => x.TargetId,
                    principalTable: "PermissionDelegation",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "UserEvent",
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
                PermissionDelegationId = table.Column<int>(type: "INTEGER", nullable: true),
                TargetId1 = table.Column<string>(type: "TEXT", nullable: false),
                Discriminator = table.Column<string>(type: "TEXT", maxLength: 21, nullable: false),
                Description2 = table.Column<string>(type: "TEXT", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_UserEvent", x => x.Id);
                table.ForeignKey(
                    name: "FK_UserEvent_AspNetUsers_CreatorId",
                    column: x => x.CreatorId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_UserEvent_AspNetUsers_TargetId1",
                    column: x => x.TargetId1,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_UserEvent_PermissionDelegation_PermissionDelegationId",
                    column: x => x.PermissionDelegationId,
                    principalTable: "PermissionDelegation",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "SmsEvent",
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
                PermissionDelegationId = table.Column<int>(type: "INTEGER", nullable: true),
                TargetId1 = table.Column<long>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_SmsEvent", x => x.Id);
                table.ForeignKey(
                    name: "FK_SmsEvent_AspNetUsers_CreatorId",
                    column: x => x.CreatorId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_SmsEvent_PermissionDelegation_PermissionDelegationId",
                    column: x => x.PermissionDelegationId,
                    principalTable: "PermissionDelegation",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_SmsEvent_Sms_TargetId1",
                    column: x => x.TargetId1,
                    principalTable: "Sms",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "SmsTry",
            columns: table => new
            {
                Id = table.Column<long>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                LifeCycle = table.Column<int>(type: "INTEGER", nullable: false),
                CreatedTime = table.Column<DateTime>(type: "TEXT", nullable: false),
                SmsId = table.Column<long>(type: "INTEGER", nullable: false),
                Discriminator = table.Column<string>(type: "TEXT", maxLength: 13, nullable: false),
                MagfaSmsTry_MessageId = table.Column<long>(type: "INTEGER", nullable: true),
                MagfaSmsTry_EnqueueErrorReason = table.Column<int>(type: "INTEGER", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_SmsTry", x => x.Id);
                table.ForeignKey(
                    name: "FK_SmsTry_Sms_SmsId",
                    column: x => x.SmsId,
                    principalTable: "Sms",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "CardTabAssignment",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                CardId = table.Column<int>(type: "INTEGER", nullable: false),
                TabId = table.Column<int>(type: "INTEGER", nullable: false),
                Order = table.Column<int>(type: "INTEGER", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_CardTabAssignment", x => x.Id);
                table.ForeignKey(
                    name: "FK_CardTabAssignment_Card_CardId",
                    column: x => x.CardId,
                    principalTable: "Card",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_CardTabAssignment_Tab_TabId",
                    column: x => x.TabId,
                    principalTable: "Tab",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "HelpFile",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Name = table.Column<string>(type: "TEXT", nullable: false),
                ByteFileId = table.Column<int>(type: "INTEGER", nullable: false),
                CreationTime = table.Column<DateTime>(type: "TEXT", nullable: false),
                UploadedById = table.Column<string>(type: "TEXT", nullable: false),
                Version = table.Column<int>(type: "INTEGER", nullable: false),
                IsActive = table.Column<bool>(type: "INTEGER", nullable: false),
                PermissionName = table.Column<int>(type: "INTEGER", nullable: false),
                Type = table.Column<int>(type: "INTEGER", nullable: false),
                Order = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_HelpFile", x => x.Id);
                table.ForeignKey(
                    name: "FK_HelpFile_AspNetUsers_UploadedById",
                    column: x => x.UploadedById,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_HelpFile_OfficeByteFile_ByteFileId",
                    column: x => x.ByteFileId,
                    principalTable: "OfficeByteFile",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Message",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Text = table.Column<string>(type: "TEXT", nullable: true),
                ImageId = table.Column<int>(type: "INTEGER", nullable: true),
                ChatSessionId = table.Column<int>(type: "INTEGER", nullable: true),
                ReceiverId = table.Column<string>(type: "TEXT", nullable: false),
                SenderId = table.Column<string>(type: "TEXT", nullable: true),
                SendDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                ReadDate = table.Column<DateTime>(type: "TEXT", nullable: true),
                Tag_Text = table.Column<string>(type: "TEXT", nullable: true),
                Tag_Sense = table.Column<int>(type: "INTEGER", nullable: true),
                Parameter1 = table.Column<string>(type: "TEXT", nullable: true),
                Parameter2 = table.Column<string>(type: "TEXT", nullable: true),
                Parameter3 = table.Column<string>(type: "TEXT", nullable: true),
                MessageType = table.Column<string>(type: "TEXT", nullable: true),
                OfficeMessageType = table.Column<int>(type: "INTEGER", nullable: false),
                AutoShow = table.Column<bool>(type: "INTEGER", nullable: false),
                IsChat = table.Column<bool>(type: "INTEGER", nullable: false),
                IsMarked = table.Column<bool>(type: "INTEGER", nullable: false),
                AlwaysUnread = table.Column<bool>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Message", x => x.Id);
                table.ForeignKey(
                    name: "FK_Message_AspNetUsers_ReceiverId",
                    column: x => x.ReceiverId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Message_AspNetUsers_SenderId",
                    column: x => x.SenderId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Message_ChatSession_ChatSessionId",
                    column: x => x.ChatSessionId,
                    principalTable: "ChatSession",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Message_OfficeByteFile_ImageId",
                    column: x => x.ImageId,
                    principalTable: "OfficeByteFile",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "OfficeByteFileBookmark",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                OfficeByteFileId = table.Column<int>(type: "INTEGER", nullable: false),
                UserId = table.Column<string>(type: "TEXT", nullable: false),
                CreationTime = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_OfficeByteFileBookmark", x => x.Id);
                table.ForeignKey(
                    name: "FK_OfficeByteFileBookmark_AspNetUsers_UserId",
                    column: x => x.UserId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_OfficeByteFileBookmark_OfficeByteFile_OfficeByteFileId",
                    column: x => x.OfficeByteFileId,
                    principalTable: "OfficeByteFile",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "SmsTryNetworkLog",
            columns: table => new
            {
                SmsTryId = table.Column<long>(type: "INTEGER", nullable: false),
                NetworkStoredLogId = table.Column<int>(type: "INTEGER", nullable: false),
                CreatedTime = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_SmsTryNetworkLog", x => new { x.SmsTryId, x.NetworkStoredLogId });
                table.ForeignKey(
                    name: "FK_SmsTryNetworkLog_SmsTry_SmsTryId",
                    column: x => x.SmsTryId,
                    principalTable: "SmsTry",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "HelpFileSeen",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                UserId = table.Column<string>(type: "TEXT", nullable: false),
                HelpFileId = table.Column<int>(type: "INTEGER", nullable: false),
                SeenDate = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_HelpFileSeen", x => x.Id);
                table.ForeignKey(
                    name: "FK_HelpFileSeen_AspNetUsers_UserId",
                    column: x => x.UserId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_HelpFileSeen_HelpFile_HelpFileId",
                    column: x => x.HelpFileId,
                    principalTable: "HelpFile",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Place",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Name = table.Column<string>(type: "TEXT", nullable: false),
                Code = table.Column<string>(type: "TEXT", nullable: false),
                DisplayName = table.Column<string>(type: "TEXT", nullable: false, computedColumnSql: "COALESCE(Name, '') + ' (' + COALESCE(CAST(Code AS TEXT),'') + ')'", stored: true),
                Type = table.Column<int>(type: "INTEGER", nullable: false),
                CreationTime = table.Column<DateTime>(type: "TEXT", nullable: false),
                CreationEventId = table.Column<int>(type: "INTEGER", nullable: true),
                LifeCycle = table.Column<int>(type: "INTEGER", nullable: false),
                ParentId = table.Column<int>(type: "INTEGER", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Place", x => x.Id);
                table.ForeignKey(
                    name: "FK_Place_Place_ParentId",
                    column: x => x.ParentId,
                    principalTable: "Place",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "PlaceEvent",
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
                table.PrimaryKey("PK_PlaceEvent", x => x.Id);
                table.ForeignKey(
                    name: "FK_PlaceEvent_AspNetUsers_CreatorId",
                    column: x => x.CreatorId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_PlaceEvent_PermissionDelegation_PermissionDelegationId",
                    column: x => x.PermissionDelegationId,
                    principalTable: "PermissionDelegation",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_PlaceEvent_Place_TargetId",
                    column: x => x.TargetId,
                    principalTable: "Place",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Product",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Name = table.Column<string>(type: "TEXT", maxLength: 32, nullable: false),
                Code = table.Column<string>(type: "TEXT", maxLength: 8, nullable: false),
                MeasurementUnit = table.Column<int>(type: "INTEGER", nullable: false),
                CreationTime = table.Column<DateTime>(type: "TEXT", nullable: false),
                CreationEventId = table.Column<int>(type: "INTEGER", nullable: true),
                LifeCycle = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Product", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "ProductEvent",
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
                table.PrimaryKey("PK_ProductEvent", x => x.Id);
                table.ForeignKey(
                    name: "FK_ProductEvent_AspNetUsers_CreatorId",
                    column: x => x.CreatorId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_ProductEvent_PermissionDelegation_PermissionDelegationId",
                    column: x => x.PermissionDelegationId,
                    principalTable: "PermissionDelegation",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_ProductEvent_Product_TargetId",
                    column: x => x.TargetId,
                    principalTable: "Product",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "RichTableColumn",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Name = table.Column<string>(type: "TEXT", nullable: true),
                RichTableId = table.Column<int>(type: "INTEGER", nullable: false),
                IsHidden = table.Column<bool>(type: "INTEGER", nullable: false),
                Order = table.Column<int>(type: "INTEGER", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_RichTableColumn", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "RichTableSettings",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Name = table.Column<string>(type: "TEXT", nullable: true),
                PageSize = table.Column<int>(type: "INTEGER", nullable: false),
                UserId = table.Column<string>(type: "TEXT", nullable: false),
                DefaultGroupById = table.Column<int>(type: "INTEGER", nullable: true),
                DefaultSortColumnId = table.Column<int>(type: "INTEGER", nullable: true),
                DefaultSortType = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_RichTableSettings", x => x.Id);
                table.ForeignKey(
                    name: "FK_RichTableSettings_AspNetUsers_UserId",
                    column: x => x.UserId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_RichTableSettings_RichTableColumn_DefaultGroupById",
                    column: x => x.DefaultGroupById,
                    principalTable: "RichTableColumn",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_RichTableSettings_RichTableColumn_DefaultSortColumnId",
                    column: x => x.DefaultSortColumnId,
                    principalTable: "RichTableColumn",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Trade",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                Serial = table.Column<string>(type: "TEXT", maxLength: 8, nullable: false),
                TradeType = table.Column<int>(type: "INTEGER", nullable: false),
                DepotId = table.Column<int>(type: "INTEGER", nullable: false),
                CreationTime = table.Column<DateTime>(type: "TEXT", nullable: false),
                CreationEventId = table.Column<int>(type: "INTEGER", nullable: true),
                LifeCycle = table.Column<int>(type: "INTEGER", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Trade", x => x.Id);
                table.ForeignKey(
                    name: "FK_Trade_Place_DepotId",
                    column: x => x.DepotId,
                    principalTable: "Place",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "TradeEvent",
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
                table.PrimaryKey("PK_TradeEvent", x => x.Id);
                table.ForeignKey(
                    name: "FK_TradeEvent_AspNetUsers_CreatorId",
                    column: x => x.CreatorId,
                    principalTable: "AspNetUsers",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_TradeEvent_PermissionDelegation_PermissionDelegationId",
                    column: x => x.PermissionDelegationId,
                    principalTable: "PermissionDelegation",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_TradeEvent_Trade_TargetId",
                    column: x => x.TargetId,
                    principalTable: "Trade",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "TradeProductAssignment",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                TradeId = table.Column<int>(type: "INTEGER", nullable: false),
                ProductId = table.Column<int>(type: "INTEGER", nullable: false),
                Amount = table.Column<double>(type: "REAL", nullable: false),
                CreationTime = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_TradeProductAssignment", x => x.Id);
                table.ForeignKey(
                    name: "FK_TradeProductAssignment_Product_ProductId",
                    column: x => x.ProductId,
                    principalTable: "Product",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_TradeProductAssignment_Trade_TradeId",
                    column: x => x.TradeId,
                    principalTable: "Trade",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateIndex(
            name: "IX_AnomalyItem_IsChecked",
            table: "AnomalyItem",
            column: "IsChecked");

        migrationBuilder.CreateIndex(
            name: "IX_AnomalyItem_StoredAnomalyDetectionResultId",
            table: "AnomalyItem",
            column: "StoredAnomalyDetectionResultId");

        migrationBuilder.CreateIndex(
            name: "IX_AspNetRoleClaims_RoleId",
            table: "AspNetRoleClaims",
            column: "RoleId");

        migrationBuilder.CreateIndex(
            name: "RoleNameIndex",
            table: "AspNetRoles",
            column: "NormalizedName",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_AspNetUserClaims_UserId",
            table: "AspNetUserClaims",
            column: "UserId");

        migrationBuilder.CreateIndex(
            name: "IX_AspNetUserLogins_UserId",
            table: "AspNetUserLogins",
            column: "UserId");

        migrationBuilder.CreateIndex(
            name: "IX_AspNetUserRoles_RoleId",
            table: "AspNetUserRoles",
            column: "RoleId");

        migrationBuilder.CreateIndex(
            name: "EmailIndex",
            table: "AspNetUsers",
            column: "NormalizedEmail");

        migrationBuilder.CreateIndex(
            name: "IX_AspNetUsers_AvatarId",
            table: "AspNetUsers",
            column: "AvatarId");

        migrationBuilder.CreateIndex(
            name: "IX_AspNetUsers_CreationEventId",
            table: "AspNetUsers",
            column: "CreationEventId");

        migrationBuilder.CreateIndex(
            name: "IX_AspNetUsers_CreatorId",
            table: "AspNetUsers",
            column: "CreatorId");

        migrationBuilder.CreateIndex(
            name: "IX_AspNetUsers_EconomicNumber",
            table: "AspNetUsers",
            column: "EconomicNumber",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_AspNetUsers_Email",
            table: "AspNetUsers",
            column: "Email",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_AspNetUsers_NationalCode",
            table: "AspNetUsers",
            column: "NationalCode",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "UserNameIndex",
            table: "AspNetUsers",
            column: "NormalizedUserName",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_CardTabAssignment_CardId",
            table: "CardTabAssignment",
            column: "CardId");

        migrationBuilder.CreateIndex(
            name: "IX_CardTabAssignment_TabId",
            table: "CardTabAssignment",
            column: "TabId");

        migrationBuilder.CreateIndex(
            name: "IX_ChatSession_ReopenedFromChatSessionId",
            table: "ChatSession",
            column: "ReopenedFromChatSessionId");

        migrationBuilder.CreateIndex(
            name: "IX_ChatSession_User1Id",
            table: "ChatSession",
            column: "User1Id");

        migrationBuilder.CreateIndex(
            name: "IX_ChatSession_User2Id",
            table: "ChatSession",
            column: "User2Id");

        migrationBuilder.CreateIndex(
            name: "IX_FailedLoginTry_UserId",
            table: "FailedLoginTry",
            column: "UserId");

        migrationBuilder.CreateIndex(
            name: "IX_FrequentText_IsActive_Field",
            table: "FrequentText",
            columns: new[] { "IsActive", "Field" });

        migrationBuilder.CreateIndex(
            name: "IX_FrequentText_UserId_Field",
            table: "FrequentText",
            columns: new[] { "UserId", "Field" });

        migrationBuilder.CreateIndex(
            name: "IX_HelpFile_ByteFileId",
            table: "HelpFile",
            column: "ByteFileId");

        migrationBuilder.CreateIndex(
            name: "IX_HelpFile_Name_Version",
            table: "HelpFile",
            columns: new[] { "Name", "Version" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_HelpFile_UploadedById",
            table: "HelpFile",
            column: "UploadedById");

        migrationBuilder.CreateIndex(
            name: "IX_HelpFileSeen_HelpFileId",
            table: "HelpFileSeen",
            column: "HelpFileId");

        migrationBuilder.CreateIndex(
            name: "IX_HelpFileSeen_UserId_HelpFileId",
            table: "HelpFileSeen",
            columns: new[] { "UserId", "HelpFileId" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_IntroductionTourEvent_CreatorId",
            table: "IntroductionTourEvent",
            column: "CreatorId");

        migrationBuilder.CreateIndex(
            name: "IX_IntroductionTourEvent_PermissionDelegationId",
            table: "IntroductionTourEvent",
            column: "PermissionDelegationId");

        migrationBuilder.CreateIndex(
            name: "IX_IntroductionTourEvent_TargetId",
            table: "IntroductionTourEvent",
            column: "TargetId");

        migrationBuilder.CreateIndex(
            name: "IX_IntroductionTourSeen_IntroductionTourId",
            table: "IntroductionTourSeen",
            column: "IntroductionTourId");

        migrationBuilder.CreateIndex(
            name: "IX_IntroductionTourSeen_UserId",
            table: "IntroductionTourSeen",
            column: "UserId");

        migrationBuilder.CreateIndex(
            name: "IX_Message_ChatSessionId",
            table: "Message",
            column: "ChatSessionId");

        migrationBuilder.CreateIndex(
            name: "IX_Message_ImageId",
            table: "Message",
            column: "ImageId");

        migrationBuilder.CreateIndex(
            name: "IX_Message_ReceiverId",
            table: "Message",
            column: "ReceiverId");

        migrationBuilder.CreateIndex(
            name: "IX_Message_SenderId",
            table: "Message",
            column: "SenderId");

        migrationBuilder.CreateIndex(
            name: "IX_OfficeByteFile_DocumentId",
            table: "OfficeByteFile",
            column: "DocumentId");

        migrationBuilder.CreateIndex(
            name: "IX_OfficeByteFileBookmark_OfficeByteFileId",
            table: "OfficeByteFileBookmark",
            column: "OfficeByteFileId");

        migrationBuilder.CreateIndex(
            name: "IX_OfficeByteFileBookmark_UserId",
            table: "OfficeByteFileBookmark",
            column: "UserId");

        migrationBuilder.CreateIndex(
            name: "IX_OfficeDocument_OwnerId",
            table: "OfficeDocument",
            column: "OwnerId");

        migrationBuilder.CreateIndex(
            name: "IX_PermissionDelegation_DelegateFromId",
            table: "PermissionDelegation",
            column: "DelegateFromId");

        migrationBuilder.CreateIndex(
            name: "IX_PermissionDelegation_DelegateToId",
            table: "PermissionDelegation",
            column: "DelegateToId");

        migrationBuilder.CreateIndex(
            name: "IX_PermissionDelegationEvent_CreatorId",
            table: "PermissionDelegationEvent",
            column: "CreatorId");

        migrationBuilder.CreateIndex(
            name: "IX_PermissionDelegationEvent_PermissionDelegationId",
            table: "PermissionDelegationEvent",
            column: "PermissionDelegationId");

        migrationBuilder.CreateIndex(
            name: "IX_PermissionDelegationEvent_TargetId",
            table: "PermissionDelegationEvent",
            column: "TargetId");

        migrationBuilder.CreateIndex(
            name: "IX_PermissionSettings_UserId_Permission",
            table: "PermissionSettings",
            columns: new[] { "UserId", "Permission" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Place_Code",
            table: "Place",
            column: "Code",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Place_CreationEventId",
            table: "Place",
            column: "CreationEventId");

        migrationBuilder.CreateIndex(
            name: "IX_Place_Name",
            table: "Place",
            column: "Name",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Place_ParentId",
            table: "Place",
            column: "ParentId");

        migrationBuilder.CreateIndex(
            name: "IX_Place_Type_Code",
            table: "Place",
            columns: new[] { "Type", "Code" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_PlaceEvent_CreatorId",
            table: "PlaceEvent",
            column: "CreatorId");

        migrationBuilder.CreateIndex(
            name: "IX_PlaceEvent_PermissionDelegationId",
            table: "PlaceEvent",
            column: "PermissionDelegationId");

        migrationBuilder.CreateIndex(
            name: "IX_PlaceEvent_TargetId",
            table: "PlaceEvent",
            column: "TargetId");

        migrationBuilder.CreateIndex(
            name: "IX_Product_Code",
            table: "Product",
            column: "Code",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Product_CreationEventId",
            table: "Product",
            column: "CreationEventId");

        migrationBuilder.CreateIndex(
            name: "IX_Product_Name",
            table: "Product",
            column: "Name",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_ProductEvent_CreatorId",
            table: "ProductEvent",
            column: "CreatorId");

        migrationBuilder.CreateIndex(
            name: "IX_ProductEvent_PermissionDelegationId",
            table: "ProductEvent",
            column: "PermissionDelegationId");

        migrationBuilder.CreateIndex(
            name: "IX_ProductEvent_TargetId",
            table: "ProductEvent",
            column: "TargetId");

        migrationBuilder.CreateIndex(
            name: "IX_RichTableColumn_RichTableId_Name",
            table: "RichTableColumn",
            columns: new[] { "RichTableId", "Name" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_RichTableSettings_DefaultGroupById",
            table: "RichTableSettings",
            column: "DefaultGroupById");

        migrationBuilder.CreateIndex(
            name: "IX_RichTableSettings_DefaultSortColumnId",
            table: "RichTableSettings",
            column: "DefaultSortColumnId");

        migrationBuilder.CreateIndex(
            name: "IX_RichTableSettings_Name_UserId",
            table: "RichTableSettings",
            columns: new[] { "Name", "UserId" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_RichTableSettings_UserId",
            table: "RichTableSettings",
            column: "UserId");

        migrationBuilder.CreateIndex(
            name: "IX_Sms_RecipentId",
            table: "Sms",
            column: "RecipentId");

        migrationBuilder.CreateIndex(
            name: "IX_SmsEvent_CreatorId",
            table: "SmsEvent",
            column: "CreatorId");

        migrationBuilder.CreateIndex(
            name: "IX_SmsEvent_PermissionDelegationId",
            table: "SmsEvent",
            column: "PermissionDelegationId");

        migrationBuilder.CreateIndex(
            name: "IX_SmsEvent_TargetId1",
            table: "SmsEvent",
            column: "TargetId1");

        migrationBuilder.CreateIndex(
            name: "IX_SmsTry_SmsId",
            table: "SmsTry",
            column: "SmsId");

        migrationBuilder.CreateIndex(
            name: "IX_SparseModeSetting_UserId_WorkspaceName_SparseModeKey",
            table: "SparseModeSetting",
            columns: new[] { "UserId", "WorkspaceName", "SparseModeKey" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_StoredAnomalyDetectionResult_AnomaliesCount",
            table: "StoredAnomalyDetectionResult",
            column: "AnomaliesCount");

        migrationBuilder.CreateIndex(
            name: "IX_StoredAnomalyDetectionResult_AnomalyName_AnomalyVersion",
            table: "StoredAnomalyDetectionResult",
            columns: new[] { "AnomalyName", "AnomalyVersion" });

        migrationBuilder.CreateIndex(
            name: "IX_StoredAnomalyDetectionResult_FinishTime",
            table: "StoredAnomalyDetectionResult",
            column: "FinishTime");

        migrationBuilder.CreateIndex(
            name: "IX_StoredAnomalyDetectionResult_IsChecked",
            table: "StoredAnomalyDetectionResult",
            column: "IsChecked");

        migrationBuilder.CreateIndex(
            name: "IX_StoredAnomalyDetectionResult_StartTime",
            table: "StoredAnomalyDetectionResult",
            column: "StartTime");

        migrationBuilder.CreateIndex(
            name: "IX_StoredAnomalyDetectionResult_TriggeredById",
            table: "StoredAnomalyDetectionResult",
            column: "TriggeredById");

        migrationBuilder.CreateIndex(
            name: "IX_Tab_Name_UserId_Container",
            table: "Tab",
            columns: new[] { "Name", "UserId", "Container" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Tab_UserId",
            table: "Tab",
            column: "UserId");

        migrationBuilder.CreateIndex(
            name: "IX_Trade_CreationEventId",
            table: "Trade",
            column: "CreationEventId");

        migrationBuilder.CreateIndex(
            name: "IX_Trade_DepotId",
            table: "Trade",
            column: "DepotId");

        migrationBuilder.CreateIndex(
            name: "IX_Trade_Serial",
            table: "Trade",
            column: "Serial",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_TradeEvent_CreatorId",
            table: "TradeEvent",
            column: "CreatorId");

        migrationBuilder.CreateIndex(
            name: "IX_TradeEvent_PermissionDelegationId",
            table: "TradeEvent",
            column: "PermissionDelegationId");

        migrationBuilder.CreateIndex(
            name: "IX_TradeEvent_TargetId",
            table: "TradeEvent",
            column: "TargetId");

        migrationBuilder.CreateIndex(
            name: "IX_TradeProductAssignment_ProductId",
            table: "TradeProductAssignment",
            column: "ProductId");

        migrationBuilder.CreateIndex(
            name: "IX_TradeProductAssignment_TradeId",
            table: "TradeProductAssignment",
            column: "TradeId");

        migrationBuilder.CreateIndex(
            name: "IX_UserEvent_CreatorId",
            table: "UserEvent",
            column: "CreatorId");

        migrationBuilder.CreateIndex(
            name: "IX_UserEvent_PermissionDelegationId",
            table: "UserEvent",
            column: "PermissionDelegationId");

        migrationBuilder.CreateIndex(
            name: "IX_UserEvent_TargetId1",
            table: "UserEvent",
            column: "TargetId1");

        migrationBuilder.AddForeignKey(
            name: "FK_AnomalyItem_StoredAnomalyDetectionResult_StoredAnomalyDetectionResultId",
            table: "AnomalyItem",
            column: "StoredAnomalyDetectionResultId",
            principalTable: "StoredAnomalyDetectionResult",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_AspNetUserClaims_AspNetUsers_UserId",
            table: "AspNetUserClaims",
            column: "UserId",
            principalTable: "AspNetUsers",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_AspNetUserLogins_AspNetUsers_UserId",
            table: "AspNetUserLogins",
            column: "UserId",
            principalTable: "AspNetUsers",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_AspNetUserRoles_AspNetUsers_UserId",
            table: "AspNetUserRoles",
            column: "UserId",
            principalTable: "AspNetUsers",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_AspNetUsers_OfficeByteFile_AvatarId",
            table: "AspNetUsers",
            column: "AvatarId",
            principalTable: "OfficeByteFile",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_AspNetUsers_UserEvent_CreationEventId",
            table: "AspNetUsers",
            column: "CreationEventId",
            principalTable: "UserEvent",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_Place_PlaceEvent_CreationEventId",
            table: "Place",
            column: "CreationEventId",
            principalTable: "PlaceEvent",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_Product_ProductEvent_CreationEventId",
            table: "Product",
            column: "CreationEventId",
            principalTable: "ProductEvent",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_RichTableColumn_RichTableSettings_RichTableId",
            table: "RichTableColumn",
            column: "RichTableId",
            principalTable: "RichTableSettings",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_Trade_TradeEvent_CreationEventId",
            table: "Trade",
            column: "CreationEventId",
            principalTable: "TradeEvent",
            principalColumn: "Id",
            onDelete: ReferentialAction.Restrict);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_OfficeDocument_AspNetUsers_OwnerId",
            table: "OfficeDocument");

        migrationBuilder.DropForeignKey(
            name: "FK_PermissionDelegation_AspNetUsers_DelegateFromId",
            table: "PermissionDelegation");

        migrationBuilder.DropForeignKey(
            name: "FK_PermissionDelegation_AspNetUsers_DelegateToId",
            table: "PermissionDelegation");

        migrationBuilder.DropForeignKey(
            name: "FK_PlaceEvent_AspNetUsers_CreatorId",
            table: "PlaceEvent");

        migrationBuilder.DropForeignKey(
            name: "FK_ProductEvent_AspNetUsers_CreatorId",
            table: "ProductEvent");

        migrationBuilder.DropForeignKey(
            name: "FK_RichTableSettings_AspNetUsers_UserId",
            table: "RichTableSettings");

        migrationBuilder.DropForeignKey(
            name: "FK_TradeEvent_AspNetUsers_CreatorId",
            table: "TradeEvent");

        migrationBuilder.DropForeignKey(
            name: "FK_UserEvent_AspNetUsers_CreatorId",
            table: "UserEvent");

        migrationBuilder.DropForeignKey(
            name: "FK_UserEvent_AspNetUsers_TargetId1",
            table: "UserEvent");

        migrationBuilder.DropForeignKey(
            name: "FK_PlaceEvent_PermissionDelegation_PermissionDelegationId",
            table: "PlaceEvent");

        migrationBuilder.DropForeignKey(
            name: "FK_ProductEvent_PermissionDelegation_PermissionDelegationId",
            table: "ProductEvent");

        migrationBuilder.DropForeignKey(
            name: "FK_TradeEvent_PermissionDelegation_PermissionDelegationId",
            table: "TradeEvent");

        migrationBuilder.DropForeignKey(
            name: "FK_Place_PlaceEvent_CreationEventId",
            table: "Place");

        migrationBuilder.DropForeignKey(
            name: "FK_Trade_Place_DepotId",
            table: "Trade");

        migrationBuilder.DropForeignKey(
            name: "FK_Product_ProductEvent_CreationEventId",
            table: "Product");

        migrationBuilder.DropForeignKey(
            name: "FK_RichTableColumn_RichTableSettings_RichTableId",
            table: "RichTableColumn");

        migrationBuilder.DropForeignKey(
            name: "FK_Trade_TradeEvent_CreationEventId",
            table: "Trade");

        migrationBuilder.DropTable(
            name: "AnomalyItem");

        migrationBuilder.DropTable(
            name: "AspNetRoleClaims");

        migrationBuilder.DropTable(
            name: "AspNetUserClaims");

        migrationBuilder.DropTable(
            name: "AspNetUserLogins");

        migrationBuilder.DropTable(
            name: "AspNetUserRoles");

        migrationBuilder.DropTable(
            name: "AspNetUserTokens");

        migrationBuilder.DropTable(
            name: "CardTabAssignment");

        migrationBuilder.DropTable(
            name: "DbVariable");

        migrationBuilder.DropTable(
            name: "FailedLoginTry");

        migrationBuilder.DropTable(
            name: "FrequentText");

        migrationBuilder.DropTable(
            name: "HelpFileSeen");

        migrationBuilder.DropTable(
            name: "IntroductionTourEvent");

        migrationBuilder.DropTable(
            name: "IntroductionTourSeen");

        migrationBuilder.DropTable(
            name: "Message");

        migrationBuilder.DropTable(
            name: "OfficeByteFileBookmark");

        migrationBuilder.DropTable(
            name: "PermissionDelegationEvent");

        migrationBuilder.DropTable(
            name: "PermissionSettings");

        migrationBuilder.DropTable(
            name: "SmsEvent");

        migrationBuilder.DropTable(
            name: "SmsTryNetworkLog");

        migrationBuilder.DropTable(
            name: "SparseModeSetting");

        migrationBuilder.DropTable(
            name: "StoredTSQLAnomalyPattern");

        migrationBuilder.DropTable(
            name: "TradeProductAssignment");

        migrationBuilder.DropTable(
            name: "StoredAnomalyDetectionResult");

        migrationBuilder.DropTable(
            name: "AspNetRoles");

        migrationBuilder.DropTable(
            name: "Card");

        migrationBuilder.DropTable(
            name: "Tab");

        migrationBuilder.DropTable(
            name: "HelpFile");

        migrationBuilder.DropTable(
            name: "IntroductionTour");

        migrationBuilder.DropTable(
            name: "ChatSession");

        migrationBuilder.DropTable(
            name: "SmsTry");

        migrationBuilder.DropTable(
            name: "Sms");

        migrationBuilder.DropTable(
            name: "AspNetUsers");

        migrationBuilder.DropTable(
            name: "OfficeByteFile");

        migrationBuilder.DropTable(
            name: "UserEvent");

        migrationBuilder.DropTable(
            name: "OfficeDocument");

        migrationBuilder.DropTable(
            name: "PermissionDelegation");

        migrationBuilder.DropTable(
            name: "PlaceEvent");

        migrationBuilder.DropTable(
            name: "Place");

        migrationBuilder.DropTable(
            name: "ProductEvent");

        migrationBuilder.DropTable(
            name: "Product");

        migrationBuilder.DropTable(
            name: "RichTableSettings");

        migrationBuilder.DropTable(
            name: "RichTableColumn");

        migrationBuilder.DropTable(
            name: "TradeEvent");

        migrationBuilder.DropTable(
            name: "Trade");
    }
}
