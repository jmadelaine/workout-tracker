using System;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using WorkoutTrackerApi.Services;
using WorkoutTrackerApi.Services.Interfaces;

namespace WorkoutTrackerApi
{
    public class Startup
    {
        public Startup(IConfiguration configuration)
        {
            Configuration = configuration;
        }

        public IConfiguration Configuration { get; }

        public void ConfigureServices(IServiceCollection services)
        {
            services.AddMvc();

            services.AddSingleton<IDataAccess, LocalFileDataAccess>();
            services.AddTransient<IWorkoutTemplateService, WorkoutTemplateService>();
            services.AddTransient<IExerciseService, ExerciseService>();
            services.AddTransient<IDiaryService, DiaryService>();
        }

        public void Configure(IApplicationBuilder app, IHostingEnvironment env)
        {
            if (Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") == "Development")
            {
                app.UseCors(builder => { builder.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod(); });
            }

            app.UseMvc();
        }
    }
}
