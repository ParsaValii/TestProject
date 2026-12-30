using Microsoft.AspNetCore.Mvc;

namespace WMM.PlaceNS;

public interface IPlacesController
{
    IActionResult SeePlace(int id);
}