module.exports = {
  UpdateUsers: function (req) {
    return {
      table: "users",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatelocation: function (req) {
    return {
      table: "location",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatehospital: function (req) {
    return {
      table: "hospital",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatespecialist: function (req) {
    return {
      table: "specialist",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatepatient: function (req) {
    return {
      table: "patient",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatedoctor: function (req) {
    return {
      table: "doctor",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatedoctorusermapping: function (req) {
    return {
      table: "doctorusermapping",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatepatientusermapping: function (req) {
    return {
      table: "patientusermapping",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatediseasetype: function (req) {
    return {
      table: "diseasetype",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatemedicine: function (req) {
    return {
      table: "medicine",
      data: req.data,
      where: req.where,
    };
  }
  ,Updateappointment: function (req) {
    return {
      table: "appointment",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatedoctordocuments: function (req) {
    return {
      table: "doctordocuments",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatedoctorprofessionaldetails: function (req) {
    return {
      table: "doctorprofessionaldetails",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatedoctorhospitalmapping: function (req) {
    return {
      table: "doctorhospitalmapping",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatepatienthospitalmapping: function (req) {
    return {
      table: "patienthospitalmapping",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatedoctorspecializationmapping: function (req) {
    return {
      table: "doctorspecializationmapping",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatepatientlogdata: function (req) {
    return {
      table: "patientlogdata",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatepatientlocationmapping: function (req) {
    return {
      table: "patientlocationmapping",
      data: req.data,
      where: req.where,
    };
  }
  ,Updatedoctorlocationmapping: function (req) {
    return {
      table: "doctorlocationmapping",
      data: req.data,
      where: req.where,
    };
  }
  ,Updateuserstype: function (req) {
    return {
      table: "userstype",
      data: req.data,
      where: req.where,
    };
  }

};
