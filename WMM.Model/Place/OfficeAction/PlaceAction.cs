namespace WMM.PlaceNS;

public enum PlaceAction
{
    NotSet,

    [ForEventOnly]
    [Create]
    CreatePlaceByCreatePage,

    [OfficeActionMannerContainer(typeof(IPlaceMannerContainer))]
    [Edit]
    [OptionsCard]
    [PlaceAction(
        AsLink = true,
        ButtonOrder = 50
    )]
    EditPlace,

    [ForEventOnly]
    [Create]
    CreatePlaceBySeedData,
}

public interface IPlaceMannerContainer : IOfficeActionMannerContainer;

public class PlaceActionAttribute : OfficeActionAttribute<Place, PlaceAction, PlaceLifeCycle>;