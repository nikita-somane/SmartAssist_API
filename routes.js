const express = require("express");
const controller = require("./controller");
const router = express.Router();

// Dummy Auth
const encryptedAuth = (req, res, next) => next();

//get
router.post("/api/GetUsersByMobileNumberAndPassword", controller.GetUsersByMobileNumberAndPassword);
router.post("/api/GetUsersByMobileNumber", controller.GetUsersByMobileNumber);
router.post("/api/GetUsersByUserId", controller.GetUsersByUserId);
router.post("/api/GetUsersByName", controller.GetUsersByName);
router.post("/api/GetUsersTypeByUsersTypeId", controller.GetUsersTypeByUsersTypeId);
router.post("/api/GetAllUsersType", controller.GetAllUsersType);
router.post("/api/GetUsersTypeByName", controller.GetUsersTypeByName);
router.post("/api/GetAllUsers",   controller.GetAllUsers);


router.post("/api/GetLocationByLocationId", controller.GetLocationByLocationId);
router.post("/api/GetLocationByCity", controller.GetLocationByCity);
router.post("/api/GetAllLocations", controller.GetAllLocations);
router.post("/api/GetLocationByUserId", controller.GetLocationByUserId);

router.post("/api/GetHospitalByHospitalId", controller.GetHospitalByHospitalId);
router.post("/api/GetHospitalByLocationId", controller.GetHospitalByLocationId);
router.post("/api/GetHospitalByName", controller.GetHospitalByName);
router.post("/api/GetHospitalByType", controller.GetHospitalByType);
router.post("/api/GetAllHospitals", controller.GetAllHospitals);
router.post("/api/GetHospitalWithLocationByHospitalId", controller.GetHospitalWithLocationByHospitalId);
router.post("/api/GetHospitalWithLocationByCity", controller.GetHospitalWithLocationByCity);

router.post("/api/GetSpecialistBySpecialistId", controller.GetSpecialistBySpecialistId);
router.post("/api/GetSpecialistBySpecialistType", controller.GetSpecialistBySpecialistType);
router.post("/api/GetAllSpecialists", controller.GetAllSpecialists);

router.post("/api/GetDoctorUserMappingByDoctorUserMappingId", controller.GetDoctorUserMappingByDoctorUserMappingId);
router.post("/api/GetDoctorUserMappingByUserId", controller.GetDoctorUserMappingByUserId);
router.post("/api/GetDoctorUserMappingByDoctorId", controller.GetDoctorUserMappingByDoctorId);
router.post("/api/GetAllDoctorUserMappings", controller.GetAllDoctorUserMappings);

router.post("/api/GetPatientUserMappingByPatientUserMappingId", controller.GetPatientUserMappingByPatientUserMappingId);
router.post("/api/GetPatientUserMappingByUserId", controller.GetPatientUserMappingByUserId);
router.post("/api/GetPatientUserMappingByPatientId", controller.GetPatientUserMappingByPatientId);
router.post("/api/GetPatientUserMappingByUserIdAndPatientId", controller.GetPatientUserMappingByUserIdAndPatientId);
router.post("/api/GetAllPatientUserMappings", controller.GetAllPatientUserMappings);

router.post("/api/GetDoctorHospitalMappingByDoctorHospitalMappingId", controller.GetDoctorHospitalMappingByDoctorHospitalMappingId);
router.post("/api/GetDoctorHospitalMappingByHospitalId", controller.GetDoctorHospitalMappingByHospitalId);
router.post("/api/GetDoctorHospitalMappingByDoctorId", controller.GetDoctorHospitalMappingByDoctorId);
router.post("/api/GetDoctorHospitalMappingByAvailableTimeSlots", controller.GetDoctorHospitalMappingByAvailableTimeSlots);
router.post("/api/GetAllDoctorHospitalMappings", controller.GetAllDoctorHospitalMappings);

router.post("/api/GetPatientHospitalMappingByPatientHospitalMappingId", controller.GetPatientHospitalMappingByPatientHospitalMappingId);
router.post("/api/GetPatientHospitalMappingByHospitalId", controller.GetPatientHospitalMappingByHospitalId);
router.post("/api/GetPatientHospitalMappingByPatientId", controller.GetPatientHospitalMappingByPatientId);
router.post("/api/GetPatientHospitalMappingByDateOfAdmission", controller.GetPatientHospitalMappingByDateOfAdmission);
router.post("/api/GetPatientHospitalMappingByDateOfDischarge", controller.GetPatientHospitalMappingByDateOfDischarge);
router.post("/api/GetAllPatientHospitalMappings", controller.GetAllPatientHospitalMappings);

router.post("/api/GetDiseaseByDiseaseId", controller.GetDiseaseByDiseaseId);
router.post("/api/GetDiseaseByDiseaseName", controller.GetDiseaseByDiseaseName);
router.post("/api/GetAllDiseases", controller.GetAllDiseases);

router.post("/api/GetDoctorSpecializationMappingByDoctorSpecializationMappingId", controller.GetDoctorSpecializationMappingByDoctorSpecializationMappingId);
router.post("/api/GetDoctorSpecializationMappingByDoctorId", controller.GetDoctorSpecializationMappingByDoctorId);
router.post("/api/GetDoctorSpecializationMappingBySpecialistId", controller.GetDoctorSpecializationMappingBySpecialistId);
router.post("/api/GetDoctorSpecializationMappingByHighGrade", controller.GetDoctorSpecializationMappingByHighGrade);
router.post("/api/GetDoctorSpecializationMappingByLowGrade", controller.GetDoctorSpecializationMappingByLowGrade);
router.post("/api/GetDoctorSpecializationMappingByExperienceYears", controller.GetDoctorSpecializationMappingByExperienceYears);
router.post("/api/GetAllDoctorSpecializationMappings", controller.GetAllDoctorSpecializationMappings);

router.post("/api/GetPatientLogDataByPatientLogDataLogId", controller.GetPatientLogDataByPatientLogDataLogId);
router.post("/api/GetPatientLogDataByUserId", controller.GetPatientLogDataByUserId);
router.post("/api/GetPatientLogDataByPatientId", controller.GetPatientLogDataByPatientId);
router.post("/api/GetPatientLogDataByDoctorId", controller.GetPatientLogDataByDoctorId);
router.post("/api/GetPatientLogDataByHospitalId", controller.GetPatientLogDataByHospitalId);
router.post("/api/GetPatientLogDataBySpecialistId", controller.GetPatientLogDataBySpecialistId);
router.post("/api/GetPatientLogDataByDiseaseId", controller.GetPatientLogDataByDiseaseId);
router.post("/api/GetPatientLogDataByMedicineId", controller.GetPatientLogDataByMedicineId);
router.post("/api/GetPatientLogDataByAppointmentId", controller.GetPatientLogDataByAppointmentId);
router.post("/api/GetPatientLogDataByDate", controller.GetPatientLogDataByDate);
router.post("/api/GetAllPatientLogData", controller.GetAllPatientLogData);

router.post("/api/GetPatientLocationMappingByPatientLocationMappingId", controller.GetPatientLocationMappingByPatientLocationMappingId);
router.post("/api/GetPatientLocationMappingByPatientId", controller.GetPatientLocationMappingByPatientId);
router.post("/api/GetPatientLocationMappingByLocationId", controller.GetPatientLocationMappingByLocationId);
router.post("/api/GetAllPatientLocationMappings", controller.GetAllPatientLocationMappings);

router.post("/api/GetDoctorLocationMappingByDoctorLocationMappingId", controller.GetDoctorLocationMappingByDoctorLocationMappingId);
router.post("/api/GetDoctorLocationMappingByDoctorId", controller.GetDoctorLocationMappingByDoctorId);
router.post("/api/GetDoctorLocationMappingByLocationId", controller.GetDoctorLocationMappingByLocationId);
router.post("/api/GetAllDoctorLocationMappings", controller.GetAllDoctorLocationMappings);

router.post("/api/GetMedicineByMedicineId", controller.GetMedicineByMedicineId);
router.post("/api/GetMedicineByMedicineName", controller.GetMedicineByMedicineName);
router.post("/api/GetMedicineByDiseaseId", controller.GetMedicineByDiseaseId);
router.post("/api/GetAllMedicines", controller.GetAllMedicines);

router.post("/api/GetPatientByPatientId", controller.GetPatientByPatientId);
router.post("/api/GetPatientByPatientName", controller.GetPatientByPatientName);
router.post("/api/GetAllPatients", controller.GetAllPatients);

router.post("/api/GetAppointmentByAppointmentId", controller.GetAppointmentByAppointmentId);
router.post("/api/GetAppointmentByUserId", controller.GetAppointmentByUserId);
router.post("/api/GetAppointmentByDoctorId", controller.GetAppointmentByDoctorId);
router.post("/api/GetAppointmentByHospitalId", controller.GetAppointmentByHospitalId);
router.post("/api/GetAppointmentByPatientId", controller.GetAppointmentByPatientId);
router.post("/api/GetAppointmentByDate", controller.GetAppointmentByDate);
router.post("/api/GetAppointmentByTimeSlot", controller.GetAppointmentByTimeSlot);
router.post("/api/GetAppointmentByStatus", controller.GetAppointmentByStatus);
router.post("/api/GetAppointmentByCreatedAt", controller.GetAppointmentByCreatedAt);
router.post("/api/GetAllAppointments", controller.GetAllAppointments);

router.post("/api/GetDoctorByDoctorId", controller.GetDoctorByDoctorId);
router.post("/api/GetDoctorByDoctorName", controller.GetDoctorByDoctorName);
router.post("/api/GetAllDoctors", controller.GetAllDoctors);

router.post("/api/GetDoctorDocumentByDoctorDocumentId", controller.GetDoctorDocumentByDoctorDocumentId);
router.post("/api/GetDoctorDocumentsByDoctorId", controller.GetDoctorDocumentsByDoctorId);
router.post("/api/GetAllDoctorDocuments", controller.GetAllDoctorDocuments);

router.post("/api/GetDoctorSpecializationMappingByDoctorSpecializationMappingId", controller.GetDoctorSpecializationMappingByDoctorSpecializationMappingId);
router.post("/api/GetDoctorSpecializationMappingByDoctorId", controller.GetDoctorSpecializationMappingByDoctorId);
router.post("/api/GetDoctorSpecializationMappingBySpecialistId", controller.GetDoctorSpecializationMappingBySpecialistId);
router.post("/api/GetDoctorSpecializationMappingByHighGrade", controller.GetDoctorSpecializationMappingByHighGrade);
router.post("/api/GetDoctorSpecializationMappingByLowGrade", controller.GetDoctorSpecializationMappingByLowGrade);
router.post("/api/GetDoctorSpecializationMappingByExperienceYears", controller.GetDoctorSpecializationMappingByExperienceYears);
router.post("/api/GetAllDoctorSpecializationMappings", controller.GetAllDoctorSpecializationMappings);

router.post("/api/GetDoctorProfessionalDetailsByDoctorProfessionalDetailsId", controller.GetDoctorProfessionalDetailsByDoctorProfessionalDetailsId);
router.post("/api/GetDoctorProfessionalDetailsByDoctorId", controller.GetDoctorProfessionalDetailsByDoctorId);
router.post("/api/GetDoctorProfessionalDetailsBySpecialistId", controller.GetDoctorProfessionalDetailsBySpecialistId);
router.post("/api/GetAllDoctorProfessionalDetails", controller.GetAllDoctorProfessionalDetails);


//Add
router.post("/api/AddUsers", controller.AddUsers);
router.post("/api/Addlocation", controller.Addlocation);
router.post("/api/Addhospital", controller.Addhospital);
router.post("/api/Addspecialist", controller.Addspecialist);
router.post("/api/Addpatient", controller.Addpatient);
router.post("/api/Adddoctor", controller.Adddoctor);
router.post("/api/Adddoctorusermapping", controller.Adddoctorusermapping);
router.post("/api/Addpatientusermapping", controller.Addpatientusermapping);
router.post("/api/Adddiseasetype", controller.Adddiseasetype);
router.post("/api/Adddmedicine", controller.Adddmedicine);
router.post("/api/Addappointment", controller.Addappointment);
router.post("/api/Adddoctordocuments", controller.Adddoctordocuments);
router.post("/api/Adddoctorprofessionaldetails", controller.Adddoctorprofessionaldetails);
router.post("/api/Adddoctorhospitalmapping", controller.Adddoctorhospitalmapping);
router.post("/api/Addpatienthospitalmapping", controller.Addpatienthospitalmapping);
router.post("/api/Adddoctorspecializationmapping", controller.Adddoctorspecializationmapping);
router.post("/api/Addpatientlogdata", controller.Addpatientlogdata);
router.post("/api/Addpatientlocationmapping", controller.Addpatientlocationmapping);
router.post("/api/Adddoctorlocationmapping", controller.Adddoctorlocationmapping);
router.post("/api/Adduserstype", controller.Adduserstype);
router.post("/api/AddChatbotLog", controller.AddChatbotLog);

//delete
router.post("/api/DeleteUsers", controller.DeleteUsers);
router.post("/api/Deletelocation", controller.Deletelocation);
router.post("/api/Deletehospital", controller.Deletehospital);
router.post("/api/Deletespecialist", controller.Deletespecialist);
router.post("/api/Deletepatient", controller.Deletepatient);
router.post("/api/Deletedoctor", controller.Deletedoctor);
router.post("/api/Deletedoctorusermapping", controller.Deletedoctorusermapping);
router.post("/api/Deletepatientusermapping", controller.Deletepatientusermapping);
router.post("/api/Deletediseasetype", controller.Deletediseasetype);
router.post("/api/Deletemedicine", controller.Deletemedicine);
router.post("/api/Deleteappointment", controller.Deleteappointment);
router.post("/api/Deletedoctordocuments", controller.Deletedoctordocuments);
router.post("/api/Deletedoctorprofessionaldetails", controller.Deletedoctorprofessionaldetails);
router.post("/api/Deletedoctorhospitalmapping", controller.Deletedoctorhospitalmapping);
router.post("/api/Deletepatienthospitalmapping", controller.Deletepatienthospitalmapping);
router.post("/api/Deletedoctorspecializationmapping", controller.Deletedoctorspecializationmapping);
router.post("/api/Deletepatientlogdata", controller.Deletepatientlogdata);
router.post("/api/Deletepatientlocationmapping", controller.Deletepatientlocationmapping);
router.post("/api/Deletedoctorlocationmapping", controller.Deletedoctorlocationmapping);
router.post("/api/Deleteuserstype", controller.Deleteuserstype);

//update
router.post("/api/UpdateUsers", controller.UpdateUsers);
router.post("/api/Updatelocation", controller.Updatelocation);
router.post("/api/Updatehospital", controller.Updatehospital);
router.post("/api/Updatespecialist", controller.Updatespecialist);
router.post("/api/Updatepatient", controller.Updatepatient);
router.post("/api/Updatedoctor", controller.Updatedoctor);
router.post("/api/Updatedoctorusermapping", controller.Updatedoctorusermapping);
router.post("/api/Updatepatientusermapping", controller.Updatepatientusermapping);
router.post("/api/Updatediseasetype", controller.Updatediseasetype);
router.post("/api/Updatemedicine", controller.Updatemedicine);
router.post("/api/Updateappointment", controller.Updateappointment);
router.post("/api/Updatedoctordocuments", controller.Updatedoctordocuments);
router.post("/api/Updatedoctorprofessionaldetails", controller.Updatedoctorprofessionaldetails);
router.post("/api/Updatedoctorhospitalmapping", controller.Updatedoctorhospitalmapping);
router.post("/api/Updatepatienthospitalmapping", controller.Updatepatienthospitalmapping);
router.post("/api/Updatedoctorspecializationmapping", controller.Updatedoctorspecializationmapping);
router.post("/api/Updatepatientlogdata", controller.Updatepatientlogdata);
router.post("/api/Updatepatientlocationmapping", controller.Updatepatientlocationmapping);
router.post("/api/Updatedoctorlocationmapping", controller.Updatedoctorlocationmapping);
router.post("/api/Updateuserstype", controller.Updateuserstype);


// -----------------------------
// CHATBOT
// -----------------------------
router.post("/api/chatbot", controller.Chatbot);
router.post("/api/GetChatbotLogByUserId", controller.GetChatbotLogByUserId);

module.exports = router;
