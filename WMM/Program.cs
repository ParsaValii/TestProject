var builder = WebApplication.CreateBuilder(args);

var setupManager = new Startup(builder.Configuration, builder.Environment);
setupManager.SetupServices(builder.Services);

var app = builder.Build();

await SeedDataManagerFactory.BuildAndRun(app.Services);

setupManager.SetupApp(app);

app.Run();