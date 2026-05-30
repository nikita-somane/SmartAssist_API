module.exports = {
  DeleteUsers: function (req) {
    return {
      table: "users",
      where: req,
    };
  }
  ,Deletelocation: function (req) {
    return {
      table: "location",
      where: req,
    };
  }
  ,Deletehospital: function (req) {
    return {
      table: "hospital",
      where: req,
    };
  }
  ,Deletespecialist: function (req) {
    return {
      table: "specialist",
      where: req,
    };
  }
  ,Deletepatient: function (req) {
    return {
      table: "patient",
      where: req,
    };
  }
  ,Deletedoctor: function (req) {
    return {
      table: "doctor",
      where: req,
    };
  }
  ,Deletedoctorusermapping: function (req) {
    return {
      table: "doctorusermapping",
      where: req,
    };
  }
  ,Deletepatientusermapping: function (req) {
    return {
      table: "patientusermapping",
      where: req,
    };
  }
  ,Deletediseasetype: function (req) {
    return {
      table: "diseasetype",
      where: req,
    };
  }
  ,Deletemedicine: function (req) {
    return {
      table: "medicine",
      where: req,
    };
  }
  ,Deleteappointment: function (req) {
    return {
      table: "appointment",
      where: req,
    };
  }
  ,Deletedoctordocuments: function (req) {
    return {
      table: "doctordocuments",
      where: req,
    };
  }
  ,Deletedoctorprofessionaldetails: function (req) {
    return {
      table: "doctorprofessionaldetails",
      where: req,
    };
  }
  ,Deletedoctorhospitalmapping: function (req) {
    return {
      table: "doctorhospitalmapping",
      where: req,
    };
  }
  ,Deletepatienthospitalmapping: function (req) {
    return {
      table: "patienthospitalmapping",
      where: req,
    };
  }
  ,Deletedoctorspecializationmapping: function (req) {
    return {
      table: "doctorspecializationmapping",
      where: req,
    };
  }
  ,Deletepatientlogdata: function (req) {
    return {
      table: "patientlogdata",
      where: req,
    };
  }
  ,Deletepatientlocationmapping: function (req) {
    return {
      table: "patientlocationmapping",
      where: req,
    };
  }
  ,Deletedoctorlocationmapping: function (req) {
    return {
      table: "doctorlocationmapping",
      where: req,
    };
  } 
  ,Deleteuserstype: function (req) {
    return {
      table: "userstype",
      where: req,
    };
  }

};
