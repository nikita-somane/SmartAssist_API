
const Insert = require("./models/insert.model");
const Select = require("./models/select.model");
const Update = require("./models/update.model");
const Delete = require("./models/delete.model");


// ===================== SQL BUILDER (ONLY FOR DYNAMIC MODELS) =====================
function buildQuery(obj) {

  // INSERT (dynamic)
  if (obj.table && obj.data && !obj.where) {
    const keys = Object.keys(obj.data[0]);
    const placeholders = keys.map(() => "?").join(", ");
    const values = Object.values(obj.data[0]);

    return {
      query: `INSERT INTO ${obj.table} (${keys.join(", ")}) VALUES (${placeholders})`,
      values
    };
  }

  // UPDATE (dynamic)
  if (obj.table && obj.data && obj.where) {
    const setKeys = Object.keys(obj.data);
    const whereKeys = Object.keys(obj.where);

    const setClause = setKeys.map(k => `${k} = ?`).join(", ");
    const whereClause = whereKeys.map(k => `${k} = ?`).join(" AND ");

    return {
      query: `UPDATE ${obj.table} SET ${setClause} WHERE ${whereClause}`,
      values: [...Object.values(obj.data), ...Object.values(obj.where)]
    };
  }

  // DELETE (dynamic)
  if (obj.table && !obj.data && obj.where) {
    const whereKeys = Object.keys(obj.where);
    const whereClause = whereKeys.map(k => `${k} = ?`).join(" AND ");

    return {
      query: `DELETE FROM ${obj.table} WHERE ${whereClause}`,
      values: Object.values(obj.where)
    };
  }

  throw new Error("Invalid dynamic query object");
}



// ===================== RUN SQL =====================
async function runQuery(modelObj, isStatic = false) {

  let sqlObj;

  // STATIC SELECT → use query directly
  if (isStatic) {
    sqlObj = {
      query: modelObj.query,
      values: modelObj.values || []
    };
  }
  else {
    sqlObj = buildQuery(modelObj); // dynamic SQL builder
  }

  console.log("Executing SQL:", sqlObj);

  const [rows] = await global.db.query(sqlObj.query, sqlObj.values);
  return rows;
}



// ===================== SERVICE EXPORT =====================
module.exports = {

  // DYNAMIC MODELS
  //add
  AddUsers: async (req) =>
    await runQuery(Insert.AddUsers(req)),

  Addlocation: async (req) =>
    await runQuery(Insert.Addlocation(req)),

  Addhospital: async (req) =>
    await runQuery(Insert.Addhospital(req)),

  Addspecialist: async (req) =>
    await runQuery(Insert.Addspecialist(req)),

  Addpatient: async (req) =>
    await runQuery(Insert.Addpatient(req)),

  Adddoctor: async (req) =>
    await runQuery(Insert.Adddoctor(req)),

  Adddoctorusermapping: async (req) =>
    await runQuery(Insert.Adddoctorusermapping(req)),

  Addpatientusermapping: async (req) =>
    await runQuery(Insert.Addpatientusermapping(req)),

  Adddiseasetype: async (req) =>
    await runQuery(Insert.Adddiseasetype(req)),

  Adddmedicine: async (req) =>
    await runQuery(Insert.Adddmedicine(req)),

  Addappointment: async (req) =>
    await runQuery(Insert.Addappointment(req)),

  Adddoctordocuments: async (req) =>
    await runQuery(Insert.Adddoctordocuments(req)),

  Adddoctorprofessionaldetails: async (req) =>
    await runQuery(Insert.Adddoctorprofessionaldetails(req)),

  Adddoctorhospitalmapping: async (req) =>
    await runQuery(Insert.Adddoctorhospitalmapping(req)),

  Addpatienthospitalmapping: async (req) =>
    await runQuery(Insert.Addpatienthospitalmapping(req)),

  Adddoctorspecializationmapping: async (req) =>
    await runQuery(Insert.Adddoctorspecializationmapping(req)),

  Addpatientlogdata: async (req) =>
    await runQuery(Insert.Addpatientlogdata(req)),

  Addpatientlocationmapping: async (req) =>
    await runQuery(Insert.Addpatientlocationmapping(req)),

  Adddoctorlocationmapping: async (req) =>
    await runQuery(Insert.Adddoctorlocationmapping(req)),

  Adduserstype: async (req) =>
    await runQuery(Insert.Adduserstype(req)),

  //delete
  DeleteUsers: async (req) =>
    await runQuery(Delete.DeleteUsers(req)),

  Deletelocation: async (req) =>
    await runQuery(Delete.Deletelocation(req)),

  Deletehospital: async (req) =>
    await runQuery(Delete.Deletehospital(req)),

  Deletespecialist: async (req) =>
    await runQuery(Delete.Deletespecialist(req)),

  Deletepatient: async (req) =>
    await runQuery(Delete.Deletepatient(req)),

  Deletedoctor: async (req) =>
    await runQuery(Delete.Deletedoctor(req)),

  Deletedoctorusermapping: async (req) =>
    await runQuery(Delete.Deletedoctorusermapping(req)),

  Deletepatientusermapping: async (req) =>
    await runQuery(Delete.Deletepatientusermapping(req)),

  Deletediseasetype: async (req) =>
    await runQuery(Delete.Deletediseasetype(req)),

  Deletemedicine: async (req) =>
    await runQuery(Delete.Deletemedicine(req)),

  Deleteappointment: async (req) =>
    await runQuery(Delete.Deleteappointment(req)),

  Deletedoctordocuments: async (req) =>
    await runQuery(Delete.Deletedoctordocuments(req)),

  Deletedoctorprofessionaldetails: async (req) =>
    await runQuery(Delete.Deletedoctorprofessionaldetails(req)),

  Deletedoctorhospitalmapping: async (req) =>
    await runQuery(Delete.Deletedoctorhospitalmapping(req)),

  Deletepatienthospitalmapping: async (req) =>
    await runQuery(Delete.Deletepatienthospitalmapping(req)),

  Deletedoctorspecializationmapping: async (req) =>
    await runQuery(Delete.Deletedoctorspecializationmapping(req)),

  Deletepatientlogdata: async (req) =>
    await runQuery(Delete.Deletepatientlogdata(req)),

  Deletepatientlocationmapping: async (req) =>
    await runQuery(Delete.Deletepatientlocationmapping(req)),

  Deletedoctorlocationmapping: async (req) =>
    await runQuery(Delete.Deletedoctorlocationmapping(req)),

  Deleteuserstype: async (req) =>
    await runQuery(Delete.Deleteuserstype(req)),


  //update
  UpdateUsers: async (req) =>
    await runQuery(Update.UpdateUsers(req)),

  Updatelocation: async (req) =>
    await runQuery(Update.Updatelocation(req)),

  Updatehospital: async (req) =>
    await runQuery(Update.Updatehospital(req)),

  Updatespecialist: async (req) =>
    await runQuery(Update.Updatespecialist(req)),

  Updatepatient: async (req) =>
    await runQuery(Update.Updatepatient(req)),

  Updatedoctor: async (req) =>
    await runQuery(Update.Updatedoctor(req)),

  Updatedoctorusermapping: async (req) =>
    await runQuery(Update.Updatedoctorusermapping(req)),

  Updatepatientusermapping: async (req) =>
    await runQuery(Update.Updatepatientusermapping(req)),

  Updatediseasetype: async (req) =>
    await runQuery(Update.Updatediseasetype(req)),

  Updatemedicine: async (req) =>
    await runQuery(Update.Updatemedicine(req)),

  Updateappointment: async (req) =>
    await runQuery(Update.Updateappointment(req)),

  Updatedoctordocuments: async (req) =>
    await runQuery(Update.Updatedoctordocuments(req)),

  Updatedoctorprofessionaldetails: async (req) =>
    await runQuery(Update.Updatedoctorprofessionaldetails(req)),

  Updatedoctorhospitalmapping: async (req) =>
    await runQuery(Update.Updatedoctorhospitalmapping(req)),

  Updatepatienthospitalmapping: async (req) =>
    await runQuery(Update.Updatepatienthospitalmapping(req)),

  Updatedoctorspecializationmapping: async (req) =>
    await runQuery(Update.Updatedoctorspecializationmapping(req)),

  Updatepatientlogdata: async (req) =>
    await runQuery(Update.Updatepatientlogdata(req)),

  Updatepatientlocationmapping: async (req) =>
    await runQuery(Update.Updatepatientlocationmapping(req)),

  Updatedoctorlocationmapping: async (req) =>
    await runQuery(Update.Updatedoctorlocationmapping(req)),

  Updateuserstype: async (req) =>
    await runQuery(Update.Updateuserstype(req)),


  // STATIC SELECT QUERIES
  // ----------------- USERS -----------------
  GetUsersByMobileNumberAndPassword: async (req) =>
    await runQuery(Select.GetUsersByMobileNumberAndPassword(req), true),

  GetUsersByMobileNumber: async (req) =>
    await runQuery(Select.GetUsersByMobileNumber(req), true),

  GetUsersByUserId: async (req) =>
    await runQuery(Select.GetUsersByUserId(req), true),

  GetUsersByName: async (req) =>
    await runQuery(Select.GetUsersByName(req), true),

  GetUsersTypeByUsersTypeId: async (req) =>
    await runQuery(Select.GetUsersTypeByUsersTypeId(req), true),

  GetAllUsersType: async (req) =>
    await runQuery(Select.GetAllUsersType(req), true),

  GetUsersTypeByName: async (req) =>
    await runQuery(Select.GetUsersTypeByName(req), true),

  GetAllUsers: async (req) =>
    await runQuery(Select.GetAllUsers(req), true),


  // ----------------- LOCATION -----------------
  GetLocationByLocationId: async (req) =>
    await runQuery(Select.GetLocationByLocationId(req), true),

  GetLocationByCity: async (req) =>
    await runQuery(Select.GetLocationByCity(req), true),

  GetAllLocations: async () =>
    await runQuery(Select.GetAllLocations(), true),

  GetLocationByUserId: async (UserId) =>
    await runQuery(Select.GetLocationByUserId(UserId), true),

  // ----------------- HOSPITAL -----------------
  GetHospitalByHospitalId: async (req) =>
    await runQuery(Select.GetHospitalByHospitalId(req), true),

  GetHospitalByLocationId: async (req) =>
    await runQuery(Select.GetHospitalByLocationId(req), true),

  GetHospitalByName: async (req) =>
    await runQuery(Select.GetHospitalByName(req), true),

  GetHospitalByType: async (req) =>
    await runQuery(Select.GetHospitalByType(req), true),

  GetAllHospitals: async () =>
    await runQuery(Select.GetAllHospitals(), true),

  GetHospitalWithLocationByHospitalId: async (req) =>
    await runQuery(Select.GetHospitalWithLocationByHospitalId(req), true),

  GetHospitalWithLocationByCity: async (req) =>
    await runQuery(Select.GetHospitalWithLocationByCity(req), true),

  // ----------------- SPECIALIST -----------------
  GetSpecialistBySpecialistId: async (req) =>
    await runQuery(Select.GetSpecialistBySpecialistId(req), true),

  GetSpecialistBySpecialistType: async (req) =>
    await runQuery(Select.GetSpecialistBySpecialistType(req), true),

  GetAllSpecialists: async () =>
    await runQuery(Select.GetAllSpecialists(), true),

  // ----------------- DOCTOR USER MAPPING -----------------
  GetDoctorUserMappingByDoctorUserMappingId: async (req) =>
    await runQuery(Select.GetDoctorUserMappingByDoctorUserMappingId(req), true),

  GetDoctorUserMappingByUserId: async (req) =>
    await runQuery(Select.GetDoctorUserMappingByUserId(req), true),

  GetDoctorUserMappingByDoctorId: async (req) =>
    await runQuery(Select.GetDoctorUserMappingByDoctorId(req), true),

  GetAllDoctorUserMappings: async () =>
    await runQuery(Select.GetAllDoctorUserMappings(), true),

  // ----------------- PATIENT USER MAPPING -----------------
  GetPatientUserMappingByPatientUserMappingId: async (req) =>
    await runQuery(Select.GetPatientUserMappingByPatientUserMappingId(req), true),

  GetPatientUserMappingByUserId: async (req) =>
    await runQuery(Select.GetPatientUserMappingByUserId(req), true),

  GetPatientUserMappingByPatientId: async (req) =>
    await runQuery(Select.GetPatientUserMappingByPatientId(req), true),

  GetPatientUserMappingByUserIdAndPatientId: async (req) =>
    await runQuery(Select.GetPatientUserMappingByUserIdAndPatientId(req), true),

  GetAllPatientUserMappings: async () =>
    await runQuery(Select.GetAllPatientUserMappings(), true),

  // ----------------- DOCTOR HOSPITAL MAPPING -----------------
  GetDoctorHospitalMappingByDoctorHospitalMappingId: async (req) =>
    await runQuery(Select.GetDoctorHospitalMappingByDoctorHospitalMappingId(req), true),

  GetDoctorHospitalMappingByHospitalId: async (req) =>
    await runQuery(Select.GetDoctorHospitalMappingByHospitalId(req), true),

  GetDoctorHospitalMappingByDoctorId: async (req) =>
    await runQuery(Select.GetDoctorHospitalMappingByDoctorId(req), true),

  GetDoctorHospitalMappingByAvailableTimeSlots: async (req) =>
    await runQuery(Select.GetDoctorHospitalMappingByAvailableTimeSlots(req), true),

  GetAllDoctorHospitalMappings: async () =>
    await runQuery(Select.GetAllDoctorHospitalMappings(), true),

  // ----------------- PATIENT HOSPITAL MAPPING -----------------
  GetPatientHospitalMappingByPatientHospitalMappingId: async (req) =>
    await runQuery(Select.GetPatientHospitalMappingByPatientHospitalMappingId(req), true),

  GetPatientHospitalMappingByHospitalId: async (req) =>
    await runQuery(Select.GetPatientHospitalMappingByHospitalId(req), true),

  GetPatientHospitalMappingByPatientId: async (req) =>
    await runQuery(Select.GetPatientHospitalMappingByPatientId(req), true),

  GetPatientHospitalMappingByDateOfAdmission: async (req) =>
    await runQuery(Select.GetPatientHospitalMappingByDateOfAdmission(req), true),

  GetPatientHospitalMappingByDateOfDischarge: async (req) =>
    await runQuery(Select.GetPatientHospitalMappingByDateOfDischarge(req), true),

  GetAllPatientHospitalMappings: async () =>
    await runQuery(Select.GetAllPatientHospitalMappings(), true),

  // ----------------- DISEASE TYPE -----------------
  GetDiseaseByDiseaseId: async (req) =>
    await runQuery(Select.GetDiseaseByDiseaseId(req), true),

  GetDiseaseByDiseaseName: async (req) =>
    await runQuery(Select.GetDiseaseByDiseaseName(req), true),

  GetAllDiseases: async () =>
    await runQuery(Select.GetAllDiseases(), true),

  // ----------------- DOCTOR SPECIALIZATION MAPPING -----------------
  GetDoctorSpecializationMappingByDoctorSpecializationMappingId: async (req) =>
    await runQuery(Select.GetDoctorSpecializationMappingByDoctorSpecializationMappingId(req), true),

  GetDoctorSpecializationMappingByDoctorId: async (req) =>
    await runQuery(Select.GetDoctorSpecializationMappingByDoctorId(req), true),

  GetDoctorSpecializationMappingBySpecialistId: async (req) =>
    await runQuery(Select.GetDoctorSpecializationMappingBySpecialistId(req), true),

  GetDoctorSpecializationMappingByHighGrade: async (req) =>
    await runQuery(Select.GetDoctorSpecializationMappingByHighGrade(req), true),

  GetDoctorSpecializationMappingByLowGrade: async (req) =>
    await runQuery(Select.GetDoctorSpecializationMappingByLowGrade(req), true),

  GetDoctorSpecializationMappingByExperienceYears: async (req) =>
    await runQuery(Select.GetDoctorSpecializationMappingByExperienceYears(req), true),

  GetAllDoctorSpecializationMappings: async () =>
    await runQuery(Select.GetAllDoctorSpecializationMappings(), true),

  // ----------------- PATIENT LOG DATA -----------------
  GetPatientLogDataByPatientLogDataLogId: async (req) =>
    await runQuery(Select.GetPatientLogDataByPatientLogDataLogId(req), true),

  GetPatientLogDataByUserId: async (req) =>
    await runQuery(Select.GetPatientLogDataByUserId(req), true),

  GetPatientLogDataByPatientId: async (req) =>
    await runQuery(Select.GetPatientLogDataByPatientId(req), true),

  GetPatientLogDataByDoctorId: async (req) =>
    await runQuery(Select.GetPatientLogDataByDoctorId(req), true),

  GetPatientLogDataByHospitalId: async (req) =>
    await runQuery(Select.GetPatientLogDataByHospitalId(req), true),

  GetPatientLogDataBySpecialistId: async (req) =>
    await runQuery(Select.GetPatientLogDataBySpecialistId(req), true),

  GetPatientLogDataByDiseaseId: async (req) =>
    await runQuery(Select.GetPatientLogDataByDiseaseId(req), true),

  GetPatientLogDataByMedicineId: async (req) =>
    await runQuery(Select.GetPatientLogDataByMedicineId(req), true),

  GetPatientLogDataByAppointmentId: async (req) =>
    await runQuery(Select.GetPatientLogDataByAppointmentId(req), true),

  GetPatientLogDataByDate: async (req) =>
    await runQuery(Select.GetPatientLogDataByDate(req), true),

  GetAllPatientLogData: async () =>
    await runQuery(Select.GetAllPatientLogData(), true),

  // ----------------- PATIENT LOCATION MAPPING -----------------
  GetPatientLocationMappingByPatientLocationMappingId: async (req) =>
    await runQuery(Select.GetPatientLocationMappingByPatientLocationMappingId(req), true),

  GetPatientLocationMappingByPatientId: async (req) =>
    await runQuery(Select.GetPatientLocationMappingByPatientId(req), true),

  GetPatientLocationMappingByLocationId: async (req) =>
    await runQuery(Select.GetPatientLocationMappingByLocationId(req), true),

  GetAllPatientLocationMappings: async () =>
    await runQuery(Select.GetAllPatientLocationMappings(), true),

  // ----------------- DOCTOR LOCATION MAPPING -----------------
  GetDoctorLocationMappingByDoctorLocationMappingId: async (req) =>
    await runQuery(Select.GetDoctorLocationMappingByDoctorLocationMappingId(req), true),

  GetDoctorLocationMappingByDoctorId: async (req) =>
    await runQuery(Select.GetDoctorLocationMappingByDoctorId(req), true),

  GetDoctorLocationMappingByLocationId: async (req) =>
    await runQuery(Select.GetDoctorLocationMappingByLocationId(req), true),

  GetAllDoctorLocationMappings: async () =>
    await runQuery(Select.GetAllDoctorLocationMappings(), true),

  // ----------------- MEDICINE -----------------
  GetMedicineByMedicineId: async (req) =>
    await runQuery(Select.GetMedicineByMedicineId(req), true),

  GetMedicineByMedicineName: async (req) =>
    await runQuery(Select.GetMedicineByMedicineName(req), true),

  GetMedicineByDiseaseId: async (req) =>
    await runQuery(Select.GetMedicineByDiseaseId(req), true),

  GetAllMedicines: async () =>
    await runQuery(Select.GetAllMedicines(), true),

  // ----------------- PATIENT -----------------
  GetPatientByPatientId: async (req) =>
    await runQuery(Select.GetPatientByPatientId(req), true),

  GetPatientByPatientName: async (req) =>
    await runQuery(Select.GetPatientByPatientName(req), true),

  GetAllPatients: async () =>
    await runQuery(Select.GetAllPatients(), true),

  // ----------------- APPOINTMENT -----------------
  GetAppointmentByAppointmentId: async (req) =>
    await runQuery(Select.GetAppointmentByAppointmentId(req), true),

  GetAppointmentByUserId: async (req) =>
    await runQuery(Select.GetAppointmentByUserId(req), true),

  GetAppointmentByDoctorId: async (req) =>
    await runQuery(Select.GetAppointmentByDoctorId(req), true),

  GetAppointmentByHospitalId: async (req) =>
    await runQuery(Select.GetAppointmentByHospitalId(req), true),

  GetAppointmentByPatientId: async (req) =>
    await runQuery(Select.GetAppointmentByPatientId(req), true),

  GetAppointmentByDate: async (req) =>
    await runQuery(Select.GetAppointmentByDate(req), true),

  GetAppointmentByTimeSlot: async (req) =>
    await runQuery(Select.GetAppointmentByTimeSlot(req), true),

  GetAppointmentByStatus: async (req) =>
    await runQuery(Select.GetAppointmentByStatus(req), true),

  GetAppointmentByCreatedAt: async (req) =>
    await runQuery(Select.GetAppointmentByCreatedAt(req), true),

  GetAllAppointments: async () =>
    await runQuery(Select.GetAllAppointments(), true),

  // ----------------- DOCTORS -----------------
  GetDoctorByDoctorId: async (req) =>
    await runQuery(Select.GetDoctorByDoctorId(req), true),

  GetDoctorByDoctorName: async (req) =>
    await runQuery(Select.GetDoctorByDoctorName(req), true),

  GetAllDoctors: async () =>
    await runQuery(Select.GetAllDoctors(), true),

  // ----------------- DOCTOR DOCUMENTS -----------------
  GetDoctorDocumentByDoctorDocumentId: async (req) =>
    await runQuery(Select.GetDoctorDocumentByDoctorDocumentId(req), true),

  GetDoctorDocumentsByDoctorId: async (req) =>
    await runQuery(Select.GetDoctorDocumentsByDoctorId(req), true),

  GetAllDoctorDocuments: async () =>
    await runQuery(Select.GetAllDoctorDocuments(), true),

  // ----------------- DOCTOR PROFESSIONAL DETAILS -----------------
  GetDoctorProfessionalDetailsByDoctorProfessionalDetailsId: async (req) =>
    await runQuery(Select.GetDoctorProfessionalDetailsByDoctorProfessionalDetailsId(req), true),

  GetDoctorProfessionalDetailsByDoctorId: async (req) =>
    await runQuery(Select.GetDoctorProfessionalDetailsByDoctorId(req), true),

  GetDoctorProfessionalDetailsBySpecialistId: async (req) =>
    await runQuery(Select.GetDoctorProfessionalDetailsBySpecialistId(req), true),

  GetAllDoctorProfessionalDetails: async () =>
    await runQuery(Select.GetAllDoctorProfessionalDetails(), true),

  GetChatbotLogByUserId: async (req) =>
  await runQuery(Select.GetChatbotLogByUserId(req), true),


// -----------------------------
// CHATBOT
// -----------------------------
  AddChatbotLog: async (req) =>
  await runQuery(Insert.AddChatbotLog(req)),

};
