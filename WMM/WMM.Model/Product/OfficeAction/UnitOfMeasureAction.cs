namespace WMM.ProductNS;

public enum UnitOfMeasureAction
{
    NotSet,

    [ForEventOnly]
    [Create]
    CreateUnitOfMeasureByCreatePage,

    [OfficeActionMannerContainer(typeof(IUnitOfMeasureMannerContainer))]
    [UnitOfMeasureAction(
        From = UnitOfMeasureLifeCycle.Active,
        To = UnitOfMeasureLifeCycle.Deactive,
        Sense = Sense.Danger,
        Icon = "fa fa-eye-slash"
    )]
    [WithRequiredDescription]
    [OptionsCard]
    DeactivateUnitOfMeasure,

    [OfficeActionMannerContainer(typeof(IUnitOfMeasureMannerContainer))]
    [UnitOfMeasureAction(
        From = UnitOfMeasureLifeCycle.Deactive,
        To = UnitOfMeasureLifeCycle.Active,
        Sense = Sense.Success,
        Icon = "fa fa-eye"
    )]
    [WithRequiredDescription]
    [OptionsCard]
    ActivateUnitOfMeasure,
}

public interface IUnitOfMeasureMannerContainer : IOfficeActionMannerContainer;

public class UnitOfMeasureActionAttribute : OfficeActionAttribute<UnitOfMeasure, UnitOfMeasureAction, UnitOfMeasureLifeCycle>;
