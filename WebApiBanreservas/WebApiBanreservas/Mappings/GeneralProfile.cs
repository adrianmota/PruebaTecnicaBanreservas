using AutoMapper;
using WebApiBanreservas.Models;
using WebApiBanreservas.ViewModels;

namespace WebApiBanreservas.Mappings
{
    public class GeneralProfile : Profile
    {
        public GeneralProfile()
        {
            CreateMap<Employee, EmployeeViewModel>()
                .ReverseMap()
                .ForMember(dest => dest.Deleted, opt => opt.Ignore())
                .ForMember(dest => dest.RegistrationDate, opt => opt.Ignore());
        }
    }
}
