namespace WMM.Common;

public class ApplicationController(IServiceProvider serviceProvider) : OfficeController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class DocumentsController(IServiceProvider serviceProvider) : DocumentsController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName, Document, ByteFile>(serviceProvider);

public class SmsesController(IServiceProvider serviceProvider) : SmsesController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class SettingsController(IServiceProvider serviceProvider) : SettingsController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class RichTableController(IServiceProvider serviceProvider) : RichTableController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class CIInfoController(IServiceProvider serviceProvider) : CIInfoController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class MessagesController(IServiceProvider serviceProvider) : MessagesController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class StoredLogsController(IServiceProvider serviceProvider) : StoredLogsController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class NetworkStoredLogController(IServiceProvider serviceProvider) : NetworkStoredLogController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class CardsController(IServiceProvider serviceProvider) : CardsController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class PowerBiReportsController(IServiceProvider serviceProvider) : PowerBiReportsController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class WhiteBoxMonitoringController(IServiceProvider serviceProvider) : WhiteBoxMonitoringController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class IntroductionToursController(IServiceProvider serviceProvider) : IntroductionToursController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class HelpFilesController(IServiceProvider serviceProvider) : HelpFilesController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class FrequentTextController(IServiceProvider serviceProvider) : FrequentTextController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);

public class PermissionDelegationsController(IServiceProvider serviceProvider) : PermissionDelegationsController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider);