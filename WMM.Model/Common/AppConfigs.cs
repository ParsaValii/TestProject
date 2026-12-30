namespace WMM.Common;

public class AppConfigs : OfficeConfigs<NaturalPerson>
{
    public override Theme DefaultTheme { get; set; } = Theme.Green;
    public override AvailableTopbarBackground DefaultTopbarBackground { get; set; } = AvailableTopbarBackground.Paint;
    public override AvailableSidebarBackground DefaultSidebarBackground { get; set; } = AvailableSidebarBackground.Black;
}