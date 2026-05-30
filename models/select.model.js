module.exports = {
    GetUsersByMobileNumberAndPassword: function (req) {
        return {
            query:
                "SELECT u.*, ut.TypeName AS UsersType, d.DoctorId, d.DoctorName "
                + "FROM users u "
                + "LEFT JOIN userstype ut ON ut.UsersTypeId = u.UsersTypeId "
                + "LEFT JOIN doctor d ON d.UserId = u.UserId "
                + "WHERE u.PhoneNo = ? AND u.Password = ?",
            values: [req.PhoneNo, req.Password]
        };
    },

    GetUsersByMobileNumber: function (req) {
        QueryContent = {
            query:
                "SELECT u.*, ut.TypeName AS UsersType "
                + "FROM users u "
                + "LEFT JOIN userstype ut ON ut.UsersTypeId = u.UsersTypeId "
                + "WHERE u.PhoneNo = '" + req.PhoneNo + "'"
        };
        return QueryContent;
    },

    GetUsersByUserId: function (req) {
        QueryContent = {
            query:
                "SELECT u.*, ut.TypeName AS UsersType "
                + "FROM users u "
                + "LEFT JOIN userstype ut ON ut.UsersTypeId = u.UsersTypeId "
                + "WHERE u.UserId = " + req.UserId
        };
        return QueryContent;
    },

    GetUsersByName: function (req) {
        QueryContent = {
            query:
                "SELECT u.*, ut.TypeName AS UsersType "
                + "FROM users u "
                + "LEFT JOIN userstype ut ON ut.UsersTypeId = u.UsersTypeId "
                + "WHERE u.UserName = '" + req.UserName + "'"
        };
        return QueryContent;
    }

    , GetUsersTypeByUsersTypeId: function (req) {
        QueryContent = {
            query:
                "SELECT ut.*, u.UserName, u.EmailId, u.PhoneNo "
                + "FROM userstype ut "
                + "LEFT JOIN users u ON u.UsersTypeId = ut.UsersTypeId "
                + "WHERE ut.UsersTypeId = " + req.UsersTypeId
        };
        return QueryContent;
    },

    GetUsersTypeByTypeName: function (req) {
        QueryContent = {
            query:
                "SELECT ut.*, u.UserName, u.EmailId, u.PhoneNo "
                + "FROM userstype ut "
                + "LEFT JOIN users u ON u.UsersTypeId = ut.UsersTypeId "
                + "WHERE ut.TypeName = '" + req.TypeName + "'"
        };
        return QueryContent;
    },

    GetAllUsersType: function () {
        QueryContent = {
            query:
                // "SELECT ut.*, u.UserName, u.EmailId, u.PhoneNo "
                "SELECT ut.* "
                + "FROM userstype ut "
            //+ "LEFT JOIN Users u ON u.UsersTypeId = ut.UsersTypeId"
        };
        return QueryContent;
    }

    , GetAllUsers: function (req) {
        QueryContent = {
            query:
                "SELECT u.*, ut.TypeName "
                + "FROM users u "
                + "LEFT JOIN userstype ut ON ut.UsersTypeId = u.UsersTypeId "
        };
        return QueryContent;
    }

    , GetLocationByLocationId: function (req) {
        QueryContent = {
            query:
                "SELECT l.*, u.UserName, u.EmailId "
                + "FROM location l "
                + "LEFT JOIN users u ON u.UserId = l.UserId "
                + "WHERE l.LocationId = " + req.LocationId
        };
        return QueryContent;
    }

    , GetLocationByCity: function (req) {
        QueryContent = {
            query:
                "SELECT l.*, u.UserName, u.EmailId "
                + "FROM location l "
                + "LEFT JOIN users u ON u.UserId = l.UserId "
                + "WHERE l.City = '" + req.City + "'"
        };
        return QueryContent;
    }

    , GetAllLocations: function () {
        QueryContent = {
            query:
                "SELECT l.*, u.UserName, u.EmailId "
                + "FROM location l "
                + "LEFT JOIN users u ON u.UserId = l.UserId"
        };
        return QueryContent;
    }
    , GetLocationByUserId: function (UserId) {
        QueryContent = {
            query:
                "SELECT l.*, u.UserName, u.EmailId "
                + "FROM location l "
                + "LEFT JOIN users u ON u.UserId = l.UserId "
                + "WHERE l.UserId = " + UserId
        };
        return QueryContent;
    }
    , GetHospitalByHospitalId: function (req) {
        QueryContent = {
            query:
                "SELECT h.*, l.Add1, l.Add2, l.Add3, l.City, l.District, l.State, l.PinCode, l.Country "
                + "FROM hospital h "
                + "LEFT JOIN location l ON h.LocationId = l.LocationId "
                + "WHERE h.HospitalId = " + req.HospitalId
        };
        return QueryContent;
    },

    GetHospitalByLocationId: function (req) {
        QueryContent = {
            query:
                "SELECT h.*, l.Add1, l.Add2, l.Add3, l.City, l.District, l.State, l.PinCode, l.Country "
                + "FROM hospital h "
                + "LEFT JOIN location l ON h.LocationId = l.LocationId "
                + "WHERE h.LocationId = " + req.LocationId
        };
        return QueryContent;
    },

    GetHospitalByName: function (req) {
        QueryContent = {
            query:
                "SELECT h.*, l.Add1, l.Add2, l.Add3, l.City, l.District, l.State, l.PinCode, l.Country "
                + "FROM hospital h "
                + "LEFT JOIN location l ON h.LocationId = l.LocationId "
                + "WHERE h.HName = '" + req.HName + "'"
        };
        return QueryContent;
    },

    GetHospitalByType: function (req) {
        QueryContent = {
            query:
                "SELECT h.*, l.Add1, l.Add2, l.Add3, l.City, l.District, l.State, l.PinCode, l.Country "
                + "FROM hospital h "
                + "LEFT JOIN location l ON h.LocationId = l.LocationId "
                + "WHERE h.Htype = '" + req.Htype + "'"
        };
        return QueryContent;
    },

    GetAllHospitals: function () {
        QueryContent = {
            query:
                "SELECT h.*, l.Add1, l.Add2, l.Add3, l.City, l.District, l.State, l.PinCode, l.Country "
                + "FROM hospital h "
                + "LEFT JOIN location l ON h.LocationId = l.LocationId"
        };
        return QueryContent;
    },

    GetHospitalWithLocationByHospitalId: function (req) {
        QueryContent = {
            query:
                "SELECT h.HospitalId, h.HName, h.Htype, h.RegistrationNumber, h.ContactNumber, "
                + "l.LocationId, l.Add1, l.Add2, l.Add3, l.City, l.District, l.Taluka, l.PinCode, l.State, l.Country "
                + "FROM hospital h "
                + "JOIN location l ON h.LocationId = l.LocationId "
                + "WHERE h.HospitalId = " + req.HospitalId
        };
        return QueryContent;
    },

    GetHospitalWithLocationByCity: function (req) {
        QueryContent = {
            query:
                "SELECT h.HospitalId, h.HName, h.Htype, h.RegistrationNumber, h.ContactNumber, "
                + "l.LocationId, l.Add1, l.Add2, l.Add3, l.City, l.District, l.State, l.PinCode "
                + "FROM hospital h "
                + "JOIN location l ON h.LocationId = l.LocationId "
                + "WHERE l.City = '" + req.City + "'"
        };
        return QueryContent;
    }
    , GetSpecialistBySpecialistId: function (req) {
        QueryContent = {
            query:
                "SELECT s.* "
                + "FROM specialist s "
                + "WHERE s.SpecialistId = " + req.SpecialistId
        };
        return QueryContent;
    },


    GetSpecialistBySpecialistType: function (req) {
        QueryContent = {
            query:
                "SELECT s.* "
                + "FROM specialist s "
                + "WHERE s.SpecialistType = '" + req.SpecialistType + "'"
        };
        return QueryContent;
    },

    GetAllSpecialists: function () {
        QueryContent = {
            query:
                "SELECT s.* "
                + "FROM specialist s"
        };
        return QueryContent;
    }

    , GetDoctorUserMappingByDoctorUserMappingId: function (req) {
        QueryContent = {
            query:
                "SELECT dum.*, u.UserName, u.EmailId, d.DoctorName "
                + "FROM doctorusermapping dum "
                + "LEFT JOIN users u ON u.UserId = dum.UserId "
                + "LEFT JOIN doctor d ON d.DoctorId = dum.DoctorId "
                + "WHERE dum.DoctorUserMappingId = " + req.DoctorUserMappingId
        };
        return QueryContent;
    },

    GetDoctorUserMappingByUserId: function (req) {
        QueryContent = {
            query:
                "SELECT dum.*, u.UserName, u.EmailId, d.DoctorName "
                + "FROM doctorusermapping dum "
                + "LEFT JOIN users u ON u.UserId = dum.UserId "
                + "LEFT JOIN doctor d ON d.DoctorId = dum.DoctorId "
                + "WHERE dum.UserId = " + req.UserId
        };
        return QueryContent;
    },

    GetAllDoctorUserMappings: function () {
        QueryContent = {
            query:
                "SELECT dum.*, u.UserName, u.EmailId, d.DoctorName "
                + "FROM doctorusermapping dum "
                + "LEFT JOIN users u ON u.UserId = dum.UserId "
                + "LEFT JOIN doctor d ON d.DoctorId = dum.DoctorId"
        };
        return QueryContent;
    },

    GetDoctorUserMappingByDoctorId: function (req) {
        QueryContent = {
            query:
                "SELECT dum.*, u.UserName, u.EmailId, d.DoctorName "
                + "FROM doctorusermapping dum "
                + "LEFT JOIN users u ON u.UserId = dum.UserId "
                + "LEFT JOIN doctor d ON d.DoctorId = dum.DoctorId "
                + "WHERE dum.DoctorId = " + req.DoctorId
        };
        return QueryContent;
    }
    , GetPatientUserMappingByPatientUserMappingId: function (req) {
        QueryContent = {
            query:
                "SELECT pum.*, u.UserName, u.EmailId, p.PatientName, p.BloodGroup "
                + "FROM patientusermapping pum "
                + "LEFT JOIN users u ON u.UserId = pum.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pum.PatientId "
                + "WHERE pum.PatientUserMappingId = " + req.PatientUserMappingId
        };
        return QueryContent;
    },

    GetPatientUserMappingByUserId: function (req) {
        QueryContent = {
            query:
                "SELECT pum.*, u.UserName, u.EmailId, p.PatientName, p.BloodGroup "
                + "FROM patientusermapping pum "
                + "LEFT JOIN users u ON u.UserId = pum.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pum.PatientId "
                + "WHERE pum.UserId = " + req.UserId
        };
        return QueryContent;
    },

    GetPatientUserMappingByPatientId: function (req) {
        QueryContent = {
            query:
                "SELECT pum.*, u.UserName, u.EmailId, p.PatientName, p.BloodGroup "
                + "FROM patientusermapping pum "
                + "LEFT JOIN users u ON u.UserId = pum.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pum.PatientId "
                + "WHERE pum.PatientId = " + req.PatientId
        };
        return QueryContent;
    },

    GetPatientUserMappingByUserIdAndPatientId: function (req) {
        QueryContent = {
            query:
                "SELECT pum.*, u.UserName, u.EmailId, p.PatientName, p.BloodGroup "
                + "FROM patientusermapping pum "
                + "LEFT JOIN users u ON u.UserId = pum.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pum.PatientId "
                + "WHERE pum.UserId = " + req.UserId
                + " AND pum.PatientId = " + req.PatientId
        };
        return QueryContent;
    },

    GetAllPatientUserMappings: function () {
        QueryContent = {
            query:
                "SELECT pum.*, u.UserName, u.EmailId, p.PatientName, p.BloodGroup "
                + "FROM patientusermapping pum "
                + "LEFT JOIN users u ON u.UserId = pum.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pum.PatientId"
        };
        return QueryContent;
    }
    , GetDoctorHospitalMappingByDoctorHospitalMappingId: function (req) {
        QueryContent = {
            query:
                "SELECT dhm.*, d.DoctorName, h.HName, h.Htype, h.ContactNumber "
                + "FROM doctorhospitalmapping dhm "
                + "LEFT JOIN doctor d ON d.DoctorId = dhm.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = dhm.HospitalId "
                + "WHERE dhm.DoctorHospitalMappingId = " + req.DoctorHospitalMappingId
        };
        return QueryContent;
    },

    GetDoctorHospitalMappingByHospitalId: function (req) {
        QueryContent = {
            query:
                "SELECT dhm.*, d.DoctorName, h.HName, h.Htype, h.ContactNumber "
                + "FROM doctorhospitalmapping dhm "
                + "LEFT JOIN doctor d ON d.DoctorId = dhm.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = dhm.HospitalId "
                + "WHERE dhm.HospitalId = " + req.HospitalId
        };
        return QueryContent;
    },

    GetDoctorHospitalMappingByDoctorId: function (req) {
        QueryContent = {
            query:
                "SELECT dhm.*, d.DoctorName, h.HName, h.Htype, h.ContactNumber "
                + "FROM doctorhospitalmapping dhm "
                + "LEFT JOIN doctor d ON d.DoctorId = dhm.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = dhm.HospitalId "
                + "WHERE dhm.DoctorId = " + req.DoctorId
        };
        return QueryContent;
    },

    GetDoctorHospitalMappingByAvailableTimeSlots: function (req) {
        QueryContent = {
            query:
                "SELECT dhm.*, d.DoctorName, h.HName, h.Htype, h.ContactNumber "
                + "FROM doctorhospitalmapping dhm "
                + "LEFT JOIN doctor d ON d.DoctorId = dhm.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = dhm.HospitalId "
                + "WHERE dhm.AvailableTimeSlots = '" + req.AvailableTimeSlots + "'"
        };
        return QueryContent;
    },

    GetAllDoctorHospitalMappings: function () {
        QueryContent = {
            query:
                "SELECT dhm.*, d.DoctorName, h.HName, h.Htype, h.ContactNumber "
                + "FROM doctorhospitalmapping dhm "
                + "LEFT JOIN doctor d ON d.DoctorId = dhm.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = dhm.HospitalId"
        };
        return QueryContent;
    }
    , GetPatientHospitalMappingByPatientHospitalMappingId: function (req) {
        QueryContent = {
            query:
                "SELECT phm.*, p.PatientName, p.BloodGroup, h.HName, h.Htype, h.ContactNumber "
                + "FROM patienthospitalmapping phm "
                + "LEFT JOIN patient p ON p.PatientId = phm.PatientId "
                + "LEFT JOIN hospital h ON h.HospitalId = phm.HospitalId "
                + "WHERE phm.PatientHospitalMappingId = " + req.PatientHospitalMappingId
        };
        return QueryContent;
    },

    GetPatientHospitalMappingByHospitalId: function (req) {
        QueryContent = {
            query:
                "SELECT phm.*, p.PatientName, p.BloodGroup, h.HName, h.Htype, h.ContactNumber "
                + "FROM patienthospitalmapping phm "
                + "LEFT JOIN patient p ON p.PatientId = phm.PatientId "
                + "LEFT JOIN hospital h ON h.HospitalId = phm.HospitalId "
                + "WHERE phm.HospitalId = " + req.HospitalId
        };
        return QueryContent;
    },

    GetPatientHospitalMappingByPatientId: function (req) {
        QueryContent = {
            query:
                "SELECT phm.*, p.PatientName, p.BloodGroup, h.HName, h.Htype, h.ContactNumber "
                + "FROM patienthospitalmapping phm "
                + "LEFT JOIN patient p ON p.PatientId = phm.PatientId "
                + "LEFT JOIN hospital h ON h.HospitalId = phm.HospitalId "
                + "WHERE phm.PatientId = " + req.PatientId
        };
        return QueryContent;
    },

    GetPatientHospitalMappingByDateOfAdmission: function (req) {
        QueryContent = {
            query:
                "SELECT phm.*, p.PatientName, p.BloodGroup, h.HName, h.Htype, h.ContactNumber "
                + "FROM patienthospitalmapping phm "
                + "LEFT JOIN patient p ON p.PatientId = phm.PatientId "
                + "LEFT JOIN hospital h ON h.HospitalId = phm.HospitalId "
                + "WHERE phm.DateOfAdmission = '" + req.DateOfAdmission + "'"
        };
        return QueryContent;
    },

    GetPatientHospitalMappingByDateOfDischarge: function (req) {
        QueryContent = {
            query:
                "SELECT phm.*, p.PatientName, p.BloodGroup, h.HName, h.Htype, h.ContactNumber "
                + "FROM patienthospitalmapping phm "
                + "LEFT JOIN patient p ON p.PatientId = phm.PatientId "
                + "LEFT JOIN hospital h ON h.HospitalId = phm.HospitalId "
                + "WHERE phm.DateOfDischarge = '" + req.DateOfDischarge + "'"
        };
        return QueryContent;
    },

    GetAllPatientHospitalMappings: function () {
        QueryContent = {
            query:
                "SELECT phm.*, p.PatientName, p.BloodGroup, h.HName, h.Htype, h.ContactNumber "
                + "FROM patienthospitalmapping phm "
                + "LEFT JOIN patient p ON p.PatientId = phm.PatientId "
                + "LEFT JOIN hospital h ON h.HospitalId = phm.HospitalId"
        };
        return QueryContent;
    }
    , GetDiseaseByDiseaseId: function (req) {
        QueryContent = {
            query:
                "SELECT dt.* "
                + "FROM diseasetype dt "
                + "WHERE dt.DiseaseId = " + req.DiseaseId
        };
        return QueryContent;
    },

    GetDiseaseByDiseaseName: function (req) {
        QueryContent = {
            query:
                "SELECT dt.* "
                + "FROM diseasetype dt "
                + "WHERE dt.DiseaseName = '" + req.DiseaseName + "'"
        };
        return QueryContent;
    },

    GetAllDiseases: function () {
        QueryContent = {
            query:
                "SELECT dt.* "
                + "FROM diseasetype dt"
        };
        return QueryContent;
    }
    , GetDoctorSpecializationMappingByDoctorSpecializationMappingId: function (req) {
        QueryContent = {
            query:
                "SELECT dsm.*, d.DoctorName, s.SpecialistType "
                + "FROM doctorspecializationmapping dsm "
                + "LEFT JOIN doctor d ON d.DoctorId = dsm.DoctorId "
                + "LEFT JOIN specialist s ON s.SpecialistId = dsm.SpecialistId "
                + "WHERE dsm.DoctorSpecializationMappingId = " + req.DoctorSpecializationMappingId
        };
        return QueryContent;
    },

    GetDoctorSpecializationMappingByDoctorId: function (req) {
        QueryContent = {
            query:
                "SELECT dsm.*, d.DoctorName, s.SpecialistType "
                + "FROM doctorspecializationmapping dsm "
                + "LEFT JOIN doctor d ON d.DoctorId = dsm.DoctorId "
                + "LEFT JOIN specialist s ON s.SpecialistId = dsm.SpecialistId "
                + "WHERE dsm.DoctorId = " + req.DoctorId
        };
        return QueryContent;
    },

    GetDoctorSpecializationMappingBySpecialistId: function (req) {
        QueryContent = {
            query:
                "SELECT dsm.*, d.DoctorName, s.SpecialistType "
                + "FROM doctorspecializationmapping dsm "
                + "LEFT JOIN doctor d ON d.DoctorId = dsm.DoctorId "
                + "LEFT JOIN specialist s ON s.SpecialistId = dsm.SpecialistId "
                + "WHERE dsm.SpecialistId = " + req.SpecialistId
        };
        return QueryContent;
    },

    GetDoctorSpecializationMappingByHighGrade: function (req) {
        QueryContent = {
            query:
                "SELECT dsm.*, d.DoctorName, s.SpecialistType "
                + "FROM doctorspecializationmapping dsm "
                + "LEFT JOIN doctor d ON d.DoctorId = dsm.DoctorId "
                + "LEFT JOIN specialist s ON s.SpecialistId = dsm.SpecialistId "
                + "WHERE dsm.HighGrade = '" + req.HighGrade + "'"
        };
        return QueryContent;
    },

    GetDoctorSpecializationMappingByLowGrade: function (req) {
        QueryContent = {
            query:
                "SELECT dsm.*, d.DoctorName, s.SpecialistType "
                + "FROM doctorspecializationmapping dsm "
                + "LEFT JOIN doctor d ON d.DoctorId = dsm.DoctorId "
                + "LEFT JOIN specialist s ON s.SpecialistId = dsm.SpecialistId "
                + "WHERE dsm.LowGrade = '" + req.LowGrade + "'"
        };
        return QueryContent;
    },

    GetDoctorSpecializationMappingByExperienceYears: function (req) {
        QueryContent = {
            query:
                "SELECT dsm.*, d.DoctorName, s.SpecialistType "
                + "FROM doctorspecializationmapping dsm "
                + "LEFT JOIN doctor d ON d.DoctorId = dsm.DoctorId "
                + "LEFT JOIN specialist s ON s.SpecialistId = dsm.SpecialistId "
                + "WHERE dsm.ExperienceYears = " + req.ExperienceYears
        };
        return QueryContent;
    },

    GetAllDoctorSpecializationMappings: function () {
        QueryContent = {
            query:
                "SELECT dsm.*, d.DoctorName, s.SpecialistType "
                + "FROM doctorspecializationmapping dsm "
                + "LEFT JOIN doctor d ON d.DoctorId = dsm.DoctorId "
                + "LEFT JOIN specialist s ON s.SpecialistId = dsm.SpecialistId"
        };
        return QueryContent;
    }

    , GetPatientLogDataByPatientLogDataLogId: function (req) {
        QueryContent = {
            query:
                "SELECT pld.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType, "
                + "s.SpecialistType, dt.DiseaseName, m.MedicineName "
                + "FROM patientlogdata pld "
                + "LEFT JOIN users u ON u.UserId = pld.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pld.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = pld.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = pld.HospitalId "
                + "LEFT JOIN specialist s ON s.SpecialistId = pld.SpecialistId "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = pld.DiseaseId "
                + "LEFT JOIN medicine m ON m.MedicineId = pld.MedicineId "
                + "WHERE pld.PatientLogDataId = " + req.PatientLogDataId
        };
        return QueryContent;
    },

    GetPatientLogDataByUserId: function (req) {
        QueryContent = {
            query:
                "SELECT pld.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType, "
                + "s.SpecialistType, dt.DiseaseName, m.MedicineName "
                + "FROM patientlogdata pld "
                + "LEFT JOIN users u ON u.UserId = pld.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pld.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = pld.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = pld.HospitalId "
                + "LEFT JOIN specialist s ON s.SpecialistId = pld.SpecialistId "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = pld.DiseaseId "
                + "LEFT JOIN medicine m ON m.MedicineId = pld.MedicineId "
                + "WHERE pld.UserId = " + req.UserId
        };
        return QueryContent;
    },

    GetPatientLogDataByPatientId: function (req) {
        QueryContent = {
            query:
                "SELECT pld.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType, "
                + "s.SpecialistType, dt.DiseaseName, m.MedicineName "
                + "FROM patientlogdata pld "
                + "LEFT JOIN users u ON u.UserId = pld.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pld.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = pld.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = pld.HospitalId "
                + "LEFT JOIN specialist s ON s.SpecialistId = pld.SpecialistId "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = pld.DiseaseId "
                + "LEFT JOIN medicine m ON m.MedicineId = pld.MedicineId "
                + "WHERE pld.PatientId = " + req.PatientId
        };
        return QueryContent;
    },

    GetPatientLogDataByDoctorId: function (req) {
        QueryContent = {
            query:
                "SELECT pld.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType, "
                + "s.SpecialistType, dt.DiseaseName, m.MedicineName "
                + "FROM patientlogdata pld "
                + "LEFT JOIN users u ON u.UserId = pld.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pld.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = pld.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = pld.HospitalId "
                + "LEFT JOIN specialist s ON s.SpecialistId = pld.SpecialistId "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = pld.DiseaseId "
                + "LEFT JOIN medicine m ON m.MedicineId = pld.MedicineId "
                + "WHERE pld.DoctorId = " + req.DoctorId
        };
        return QueryContent;
    },

    GetPatientLogDataByHospitalId: function (req) {
        QueryContent = {
            query:
                "SELECT pld.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType, "
                + "s.SpecialistType, dt.DiseaseName, m.MedicineName "
                + "FROM patientlogdata pld "
                + "LEFT JOIN users u ON u.UserId = pld.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pld.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = pld.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = pld.HospitalId "
                + "LEFT JOIN specialist s ON s.SpecialistId = pld.SpecialistId "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = pld.DiseaseId "
                + "LEFT JOIN medicine m ON m.MedicineId = pld.MedicineId "
                + "WHERE pld.HospitalId = " + req.HospitalId
        };
        return QueryContent;
    },

    GetPatientLogDataBySpecialistId: function (req) {
        QueryContent = {
            query:
                "SELECT pld.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType, "
                + "s.SpecialistType, dt.DiseaseName, m.MedicineName "
                + "FROM patientlogdata pld "
                + "LEFT JOIN users u ON u.UserId = pld.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pld.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = pld.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = pld.HospitalId "
                + "LEFT JOIN specialist s ON s.SpecialistId = pld.SpecialistId "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = pld.DiseaseId "
                + "LEFT JOIN medicine m ON m.MedicineId = pld.MedicineId "
                + "WHERE pld.SpecialistId = " + req.SpecialistId
        };
        return QueryContent;
    },

    GetPatientLogDataByDiseaseId: function (req) {
        QueryContent = {
            query:
                "SELECT pld.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType, "
                + "s.SpecialistType, dt.DiseaseName, m.MedicineName "
                + "FROM patientlogdata pld "
                + "LEFT JOIN users u ON u.UserId = pld.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pld.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = pld.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = pld.HospitalId "
                + "LEFT JOIN specialist s ON s.SpecialistId = pld.SpecialistId "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = pld.DiseaseId "
                + "LEFT JOIN medicine m ON m.MedicineId = pld.MedicineId "
                + "WHERE pld.DiseaseId = " + req.DiseaseId
        };
        return QueryContent;
    },

    GetPatientLogDataByMedicineId: function (req) {
        QueryContent = {
            query:
                "SELECT pld.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType, "
                + "s.SpecialistType, dt.DiseaseName, m.MedicineName "
                + "FROM patientlogdata pld "
                + "LEFT JOIN users u ON u.UserId = pld.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pld.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = pld.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = pld.HospitalId "
                + "LEFT JOIN specialist s ON s.SpecialistId = pld.SpecialistId "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = pld.DiseaseId "
                + "LEFT JOIN medicine m ON m.MedicineId = pld.MedicineId "
                + "WHERE pld.MedicineId = " + req.MedicineId
        };
        return QueryContent;
    },

    GetPatientLogDataByAppointmentId: function (req) {
        QueryContent = {
            query:
                "SELECT pld.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType, "
                + "s.SpecialistType, dt.DiseaseName, m.MedicineName "
                + "FROM patientlogdata pld "
                + "LEFT JOIN users u ON u.UserId = pld.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pld.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = pld.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = pld.HospitalId "
                + "LEFT JOIN specialist s ON s.SpecialistId = pld.SpecialistId "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = pld.DiseaseId "
                + "LEFT JOIN medicine m ON m.MedicineId = pld.MedicineId "
                + "WHERE pld.AppointmentId = " + req.AppointmentId
        };
        return QueryContent;
    },

    GetPatientLogDataByDate: function (req) {
        QueryContent = {
            query:
                "SELECT pld.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType, "
                + "s.SpecialistType, dt.DiseaseName, m.MedicineName "
                + "FROM patientlogdata pld "
                + "LEFT JOIN users u ON u.UserId = pld.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pld.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = pld.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = pld.HospitalId "
                + "LEFT JOIN specialist s ON s.SpecialistId = pld.SpecialistId "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = pld.DiseaseId "
                + "LEFT JOIN medicine m ON m.MedicineId = pld.MedicineId "
                + "WHERE pld.Date = '" + req.Date + "'"
        };
        return QueryContent;
    },

    GetAllPatientLogData: function () {
        QueryContent = {
            query:
                "SELECT pld.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType, "
                + "s.SpecialistType, dt.DiseaseName, m.MedicineName "
                + "FROM patientlogdata pld "
                + "LEFT JOIN users u ON u.UserId = pld.UserId "
                + "LEFT JOIN patient p ON p.PatientId = pld.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = pld.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = pld.HospitalId "
                + "LEFT JOIN specialist s ON s.SpecialistId = pld.SpecialistId "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = pld.DiseaseId "
                + "LEFT JOIN medicine m ON m.MedicineId = pld.MedicineId"
        };
        return QueryContent;
    }
    , GetPatientLocationMappingByPatientLocationMappingId: function (req) {
        QueryContent = {
            query:
                "SELECT plm.*, p.PatientName, p.BloodGroup, "
                + "l.Add1, l.Add2, l.Add3, l.City, l.District, l.Taluka, l.PinCode, l.State, l.Country "
                + "FROM patientlocationmapping plm "
                + "LEFT JOIN patient p ON p.PatientId = plm.PatientId "
                + "LEFT JOIN location l ON l.LocationId = plm.LocationId "
                + "WHERE plm.PatientLocationMappingId = " + req.PatientLocationMappingId
        };
        return QueryContent;
    },

    GetPatientLocationMappingByPatientId: function (req) {
        QueryContent = {
            query:
                "SELECT plm.*, p.PatientName, p.BloodGroup, "
                + "l.Add1, l.Add2, l.Add3, l.City, l.District, l.Taluka, l.PinCode, l.State, l.Country "
                + "FROM patientlocationmapping plm "
                + "LEFT JOIN patient p ON p.PatientId = plm.PatientId "
                + "LEFT JOIN location l ON l.LocationId = plm.LocationId "
                + "WHERE plm.PatientId = " + req.PatientId
        };
        return QueryContent;
    },

    GetPatientLocationMappingByLocationId: function (req) {
        QueryContent = {
            query:
                "SELECT plm.*, p.PatientName, p.BloodGroup, "
                + "l.Add1, l.Add2, l.Add3, l.City, l.District, l.Taluka, l.PinCode, l.State, l.Country "
                + "FROM patientlocationmapping plm "
                + "LEFT JOIN patient p ON p.PatientId = plm.PatientId "
                + "LEFT JOIN location l ON l.LocationId = plm.LocationId "
                + "WHERE plm.LocationId = " + req.LocationId
        };
        return QueryContent;
    },

    GetAllPatientLocationMappings: function () {
        QueryContent = {
            query:
                "SELECT plm.*, p.PatientName, p.BloodGroup, "
                + "l.Add1, l.Add2, l.Add3, l.City, l.District, l.Taluka, l.PinCode, l.State, l.Country "
                + "FROM patientlocationmapping plm "
                + "LEFT JOIN patient p ON p.PatientId = plm.PatientId "
                + "LEFT JOIN location l ON l.LocationId = plm.LocationId"
        };
        return QueryContent;
    }

    , GetDoctorLocationMappingByDoctorLocationMappingId: function (req) {
        QueryContent = {
            query:
                "SELECT dlm.*, d.DoctorName, "
                + "l.Add1, l.Add2, l.Add3, l.City, l.District, l.Taluka, l.PinCode, l.State, l.Country "
                + "FROM doctorlocationmapping dlm "
                + "LEFT JOIN doctor d ON d.DoctorId = dlm.DoctorId "
                + "LEFT JOIN location l ON l.LocationId = dlm.LocationId "
                + "WHERE dlm.DoctorLocationMappingId = " + req.DoctorLocationMappingId
        };
        return QueryContent;
    },

    GetDoctorLocationMappingByDoctorId: function (req) {
        QueryContent = {
            query:
                "SELECT dlm.*, d.DoctorName, "
                + "l.Add1, l.Add2, l.Add3, l.City, l.District, l.Taluka, l.PinCode, l.State, l.Country "
                + "FROM doctorlocationmapping dlm "
                + "LEFT JOIN doctor d ON d.DoctorId = dlm.DoctorId "
                + "LEFT JOIN location l ON l.LocationId = dlm.LocationId "
                + "WHERE dlm.DoctorId = " + req.DoctorId
        };
        return QueryContent;
    },

    GetDoctorLocationMappingByLocationId: function (req) {
        QueryContent = {
            query:
                "SELECT dlm.*, d.DoctorName, "
                + "l.Add1, l.Add2, l.Add3, l.City, l.District, l.Taluka, l.PinCode, l.State, l.Country "
                + "FROM doctorlocationmapping dlm "
                + "LEFT JOIN doctor d ON d.DoctorId = dlm.DoctorId "
                + "LEFT JOIN location l ON l.LocationId = dlm.LocationId "
                + "WHERE dlm.LocationId = " + req.LocationId
        };
        return QueryContent;
    },

    GetAllDoctorLocationMappings: function () {
        QueryContent = {
            query:
                "SELECT dlm.*, d.DoctorName, "
                + "l.Add1, l.Add2, l.Add3, l.City, l.District, l.Taluka, l.PinCode, l.State, l.Country "
                + "FROM doctorlocationmapping dlm "
                + "LEFT JOIN doctor d ON d.DoctorId = dlm.DoctorId "
                + "LEFT JOIN location l ON l.LocationId = dlm.LocationId"
        };
        return QueryContent;
    }

    , GetMedicineByMedicineId: function (req) {
        QueryContent = {
            query:
                "SELECT m.*, dt.DiseaseName "
                + "FROM medicine m "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = m.DiseaseId "
                + "WHERE m.MedicineId = " + req.MedicineId
        };
        return QueryContent;
    },

    GetMedicineByMedicineName: function (req) {
        QueryContent = {
            query:
                "SELECT m.*, dt.DiseaseName "
                + "FROM medicine m "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = m.DiseaseId "
                + "WHERE m.MedicineName = '" + req.MedicineName + "'"
        };
        return QueryContent;
    },

    GetMedicineByDiseaseId: function (req) {
        QueryContent = {
            query:
                "SELECT m.*, dt.DiseaseName "
                + "FROM medicine m "
                + "LEFT JOIN diseasetype dt ON dt.DiseaseId = m.DiseaseId "
                + "WHERE m.DiseaseId = " + req.DiseaseId
        };
        return QueryContent;
    },

    GetAllMedicines: function () {
        QueryContent = {
            query:
                "SELECT * "
                + "FROM medicine "
        };
        return QueryContent;
    }


    , GetPatientByPatientId: function (req) {
        QueryContent = {
            query:
                "SELECT p.* "
                + "FROM patient p "
                + "WHERE p.PatientId = " + req.PatientId
        };
        return QueryContent;
    },

    GetPatientByPatientName: function (req) {
        QueryContent = {
            query:
                "SELECT p.* "
                + "FROM patient p "
                + "WHERE p.PatientName = '" + req.PatientName + "'"
        };
        return QueryContent;
    },

    GetAllPatients: function () {
        QueryContent = {
            query:
                "SELECT p.* "
                + "FROM patient p"
        };
        return QueryContent;
    }

    , GetAppointmentByAppointmentId: function (req) {
        QueryContent = {
            query:
                "SELECT a.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType "
                + "FROM appointment a "
                + "LEFT JOIN users u ON u.UserId = a.UserId "
                + "LEFT JOIN patient p ON p.PatientId = a.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = a.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = a.HospitalId "
                + "WHERE a.AppointmentId = " + req.AppointmentId
        };
        return QueryContent;
    },

    GetAppointmentByUserId: function (req) {
        QueryContent = {
            query:
                "SELECT a.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType "
                + "FROM appointment a "
                + "LEFT JOIN users u ON u.UserId = a.UserId "
                + "LEFT JOIN patient p ON p.PatientId = a.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = a.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = a.HospitalId "
                + "WHERE a.UserId = " + req.UserId
        };
        return QueryContent;
    },

    GetAppointmentByDoctorId: function (req) {
        QueryContent = {
            query:
                "SELECT a.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType "
                + "FROM appointment a "
                + "LEFT JOIN users u ON u.UserId = a.UserId "
                + "LEFT JOIN patient p ON p.PatientId = a.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = a.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = a.HospitalId "
                + "WHERE a.DoctorId = " + req.DoctorId
        };
        return QueryContent;
    },

    GetAppointmentByHospitalId: function (req) {
        QueryContent = {
            query:
                "SELECT a.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType "
                + "FROM appointment a "
                + "LEFT JOIN users u ON u.UserId = a.UserId "
                + "LEFT JOIN patient p ON p.PatientId = a.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = a.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = a.HospitalId "
                + "WHERE a.HospitalId = " + req.HospitalId
        };
        return QueryContent;
    },

    GetAppointmentByPatientId: function (req) {
        QueryContent = {
            query:
                "SELECT a.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType "
                + "FROM appointment a "
                + "LEFT JOIN users u ON u.UserId = a.UserId "
                + "LEFT JOIN patient p ON p.PatientId = a.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = a.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = a.HospitalId "
                + "WHERE a.PatientId = " + req.PatientId
        };
        return QueryContent;
    },

    GetAppointmentByDate: function (req) {
        QueryContent = {
            query:
                "SELECT a.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType "
                + "FROM appointment a "
                + "LEFT JOIN users u ON u.UserId = a.UserId "
                + "LEFT JOIN patient p ON p.PatientId = a.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = a.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = a.HospitalId "
                + "WHERE a.Date = '" + req.Date + "'"
        };
        return QueryContent;
    },

    GetAppointmentByTimeSlot: function (req) {
        QueryContent = {
            query:
                "SELECT a.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType "
                + "FROM appointment a "
                + "LEFT JOIN users u ON u.UserId = a.UserId "
                + "LEFT JOIN patient p ON p.PatientId = a.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = a.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = a.HospitalId "
                + "WHERE a.TimeSlot = '" + req.TimeSlot + "'"
        };
        return QueryContent;
    },

    GetAppointmentByStatus: function (req) {
        QueryContent = {
            query:
                "SELECT a.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType "
                + "FROM appointment a "
                + "LEFT JOIN users u ON u.UserId = a.UserId "
                + "LEFT JOIN patient p ON p.PatientId = a.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = a.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = a.HospitalId "
                + "WHERE a.Status = '" + req.Status + "'"
        };
        return QueryContent;
    },

    GetAppointmentByCreatedAt: function (req) {
        QueryContent = {
            query:
                "SELECT a.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType "
                + "FROM appointment a "
                + "LEFT JOIN users u ON u.UserId = a.UserId "
                + "LEFT JOIN patient p ON p.PatientId = a.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = a.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = a.HospitalId "
                + "WHERE a.CreatedAt = '" + req.CreatedAt + "'"
        };
        return QueryContent;
    },

    GetAllAppointments: function () {
        QueryContent = {
            query:
                "SELECT a.*, u.UserName, u.EmailId, "
                + "p.PatientName, p.BloodGroup, "
                + "d.DoctorName, h.HName AS HospitalName, h.Htype AS HospitalType "
                + "FROM appointment a "
                + "LEFT JOIN users u ON u.UserId = a.UserId "
                + "LEFT JOIN patient p ON p.PatientId = a.PatientId "
                + "LEFT JOIN doctor d ON d.DoctorId = a.DoctorId "
                + "LEFT JOIN hospital h ON h.HospitalId = a.HospitalId"
        };
        return QueryContent;
    }


    , GetDoctorByDoctorId: function (req) {
        QueryContent = {
            query:
                "SELECT d.* "
                + "FROM doctor d "
                + "WHERE d.DoctorId = " + req.DoctorId
        };
        return QueryContent;
    },

    GetDoctorByDoctorName: function (req) {
        QueryContent = {
            query:
                "SELECT d.* "
                + "FROM doctor d "
                + "WHERE d.DoctorName = '" + req.DoctorName + "'"
        };
        return QueryContent;
    },

    GetAllDoctors: function () {
        QueryContent = {
            query:
                "SELECT d.* "
                + "FROM doctor d"
        };
        return QueryContent;
    }

    , GetDoctorDocumentByDoctorDocumentId: function (req) {
        QueryContent = {
            query:
                "SELECT dd.*, d.DoctorName "
                + "FROM doctordocuments dd "
                + "LEFT JOIN doctor d ON d.DoctorId = dd.DoctorId "
                + "WHERE dd.DocumentId = " + req.DocumentId
        };
        return QueryContent;
    },

    //GetDoctorDocumentsByDoctorId: function (req) {
    //QueryContent = {
    //  query:
    //    "SELECT dd.*, d.DoctorName "
    //  + "FROM doctordocuments dd "
    //+ "LEFT JOIN Doctor d ON d.DoctorId = dd.DoctorId "
    //+ "WHERE dd.DoctorId = " + req.DoctorId
    //};
    //return QueryContent;
    //},
    //or
    //,GetDoctorDocumentsByDoctorId: function (req) {
    //QueryContent = {
    //query:
    //"SELECT dd.*, u.UserName, u.Surname " +
    // "FROM doctordocuments dd " +
    // "LEFT JOIN doctor d ON d.DoctorId = dd.DoctorId " +
    // "LEFT JOIN doctorusermapping dum ON dum.DoctorId = d.DoctorId " +
    // "LEFT JOIN users u ON u.UserId = dum.UserId " +
    //   "WHERE dd.DoctorId = " + req.DoctorId
    //};
    //  return QueryContent;
    //},
    GetDoctorDocumentsByDoctorId: function (req) {
        QueryContent = {
            query:
                "SELECT dd.*, u.UserName, u.Surname " +
                "FROM doctordocuments dd " +
                "LEFT JOIN doctorusermapping dum ON dum.DoctorId = dd.DoctorId " +
                "LEFT JOIN users u ON u.UserId = dum.UserId " +
                "WHERE dd.DoctorId = " + req.DoctorId
        };
        return QueryContent;
    },

    GetAllDoctorDocuments: function () {
        QueryContent = {
            query:
                "SELECT dd.*, d.DoctorName "
                + "FROM doctordocuments dd "
                + "LEFT JOIN doctor d ON d.DoctorId = dd.DoctorId"
        };
        return QueryContent;
    },

    GetDoctorProfessionalDetailsByDoctorProfessionalDetailsId: function (req) {
        QueryContent = {
            query:
                "SELECT dpd.*, d.DoctorName, s.SpecialistType "
                + "FROM doctorprofessionaldetails dpd "
                + "LEFT JOIN doctor d ON d.DoctorId = dpd.DoctorId "
                + "LEFT JOIN specialist s ON s.SpecialistId = dpd.SpecialistId "
                + "WHERE dpd.DoctorProfessionalDetailsId = " + req.DoctorProfessionalDetailsId
        };
        return QueryContent;
    },

    GetDoctorProfessionalDetailsByDoctorId: function (req) {
        QueryContent = {
            query:
                "SELECT dpd.*, d.DoctorName, s.SpecialistType "
                + "FROM doctorprofessionaldetails dpd "
                + "LEFT JOIN doctor d ON d.DoctorId = dpd.DoctorId "
                + "LEFT JOIN specialist s ON s.SpecialistId = dpd.SpecialistId "
                + "WHERE dpd.DoctorId = " + req.DoctorId
        };
        return QueryContent;
    },

    GetDoctorProfessionalDetailsBySpecialistId: function (req) {
        QueryContent = {
            query:
                "SELECT dpd.*, d.DoctorName, s.SpecialistType "
                + "FROM doctorprofessionaldetails dpd "
                + "LEFT JOIN doctor d ON d.DoctorId = dpd.DoctorId "
                + "LEFT JOIN specialist s ON s.SpecialistId = dpd.SpecialistId "
                + "WHERE dpd.SpecialistId = " + req.SpecialistId
        };
        return QueryContent;
    },

    GetAllDoctorProfessionalDetails: function () {
        QueryContent = {
            query:
                "SELECT dpd.*, d.DoctorName, s.SpecialistType "
                + "FROM doctorprofessionaldetails dpd "
                + "LEFT JOIN doctor d ON d.DoctorId = dpd.DoctorId "
                + "LEFT JOIN Specialist s ON s.SpecialistId = dpd.SpecialistId"
        };
        return QueryContent;
    }

    ,GetChatbotLogByUserId: function (req) {
    QueryContent = {
        query:
            "SELECT cl.*, u.UserName, u.EmailId "
            + "FROM chatbot_logs cl "
            + "LEFT JOIN users u ON u.UserId = cl.UserId "
            + "WHERE cl.UserId = " + req.UserId
            + " ORDER BY cl.CreatedAt DESC"
    };
    return QueryContent;
},

};