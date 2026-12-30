using Microsoft.AspNetCore.Mvc;

namespace WMM.Person;

public class UsersController(
    IServiceProvider serviceProvider) :
    UsersController<ApplicationUser, AppConfigs, ApplicationDbContext, NaturalPerson, RoleName, PermissionName>(serviceProvider),
    IUsersController
{
    #region Dashboard

    [Permission(PermissionName.NaturalPersonIndex, IsPage = true)]
    public ViewResult NaturalPersonIndex() => GetDashboard(PersonDashboardType.NaturalPerson);

    [Permission(PermissionName.SeePerson, IsPage = true)]
    public ViewResult SeePerson(string id) => GetDashboard(PersonDashboardType.SeePerson, id);

    private ViewResult GetDashboard(PersonDashboardType type, string? id = null)
    {
        ToBeSetInUrl["dashboardType"] = type;
        if (!string.IsNullOrWhiteSpace(id))
        {
            ToBeSetInUrl["id"] = id;
        }

        return View("Dashboard", new PersonDashboardViewModel());
    }


    [Permission(PermissionName.PersonIndexPermission)]
    public override async Task<JsonResult> GetRichTable()
    {
        var dashboardType = TryGetFromQuery("dashboardType", PersonDashboardType.NotSet);

        ApplicationUser? sample;
        IRichTable<ApplicationUser> richTable;

        switch (dashboardType)
        {
            case PersonDashboardType.NaturalPerson:
                CheckAccess(PermissionName.NaturalPersonIndex);

                var query = OfficeContext.DbContext.Set<NaturalPerson>();
                richTable = await PopulateRichTableAsync(query, l => l.ThenBy(s => s.Id));

                sample = new NaturalPerson() { FirstName = string.Empty, LastName = string.Empty, NationalCode = string.Empty, };
                break;

            case PersonDashboardType.SeePerson:
                CheckAccess(PermissionName.SeePerson);

                var query8 = OfficeContext.DbContext.Set<ApplicationUser>()
                    .Where(p => p.Id == Id);
                richTable = await PopulateRichTableAsync(query8, l => l.ThenBy(s => s.Id));

                sample = richTable.FirstOrDefault();
                break;

            default:
                throw new Exception($"invalid {nameof(dashboardType)}: {dashboardType}");
        }

        return await GenerateRichTableResultAsync(richTable,
            new PersonDashboardViewModel { RichTable = richTable, Type = dashboardType, Sample = sample, });
    }

    [Permission(PermissionName.PersonIndexPermission)]
    public override async Task<JsonResult> GetDetails()
    {
        var loader = OfficeContext.GetRequiredService<PersonLoader>();
        var selected = await loader.GetPerson(
            Id ?? throw new Exception("no id"),
            includeEvents: true);

        var model = new PersonDashboardViewModel
        {
            Selected = selected,
            RoleSelector = new RoleSelectorModel(),
        };

        await model.RoleSelector.Initialize(_userManager, model.Selected);

        return await GenerateRichTableDetailsResultAsync(model);
    }

    #endregion

    #region Builder

    [HttpGet]
    [Permission(PermissionName.CreateNaturalPerson, IsPage = true)]
    public IActionResult CreateNaturalPerson()
    {
        var model = new CreateNaturalPersonViewModel(OfficeContext);

        return View(model);
    }

    [HttpGet]
    [Permission(PermissionName.EditNaturalPerson)]
    public async Task<IActionResult> EditNaturalPerson(string id)
    {
        var person = await _context.Set<NaturalPerson>()
            .SingleAsync(p => p.Id == id);

        var model = new CreateNaturalPersonViewModel(person, OfficeContext);

        return View(nameof(CreateNaturalPerson), model);
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    [Permission(PermissionName.CreateNaturalPerson)]
    public async Task<IActionResult> CreateNaturalPerson(CreateNaturalPersonViewModel input)
    {
        var builder = OfficeContext.GetRequiredService<NaturalPersonBuilder>();

        var target = await builder.Run(input);

        await _context.SaveChangesAsync();

        return RedirectToAction(nameof(SeePerson), Utils.GetControllerName(nameof(UsersController)), new { target.Id });
    }
    #endregion

    public override async Task<IEnumerable<IQuickSearchResult>> GetQuickSearchResults(string term, string path)
    {
        var urlHelper = _urlHelperFactory.GetUrlHelper(_actionExecutingContext);
        term = term.Trim();

        List<QuickSearchResult> results;

        results = (await _context.Set<ApplicationUser>()
                .Where(s => s.UserName!.Contains(term) || s.DisplayId!.Contains(term) || s.DisplayName.Contains(term))
                .Select(b => new { b.Id, b.DisplayName, b.DisplayId })
                .ToListAsync())
            .Select(b => new QuickSearchResult
            {
                Url = urlHelper.Action(nameof(SeePerson), Utils.GetControllerName(nameof(UsersController)),
                    new { id = b.Id }),
                Title = b.DisplayName,
                Description = b.DisplayId,
                Rank = 1000 * term.Length,
            })
            .ToList();

        var rank = results.Count;
        foreach (var result in results.Where(i => i.Rank == 0))
        {
            result.Rank = rank--;
        }

        return results;
    }
}