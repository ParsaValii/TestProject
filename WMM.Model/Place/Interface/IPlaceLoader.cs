namespace WMM.PlaceNS;

public interface IPlaceLoader
{
    Task<Place> GetPlace(int id);
}