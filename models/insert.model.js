module.exports = {
  AddUsers: function (req) {
    return {
      table: "users",
      data: [req],
    };
  }
  ,Addlocation: function (req) {
    return {
      table: "location",
      data: [req],
    };
  }
  ,Addhospital: function (req) {
    return {
      table: "hospital",
      data: [req],
    };
  }
  ,Addspecialist: function (req) {
    return {
      table: "specialist",
      data: [req],
    };
  }
  ,Addpatient: function (req) {
    return {
      table: "patient",
      data: [req],
    };
  }
  ,Adddoctor: function (req) {
    return {
      table: "doctor",
      data: [req],
    };
  }
  ,Adddoctorusermapping: function (req) {
    return {
      table: "doctorusermapping",
      data: [req],
    };
  }
  ,Addpatientusermapping: function (req) {
    return {
      table: "patientusermapping",
      data: [req],
    };
  }
  ,Adddiseasetype: function (req) {
    return {
      table: "diseasetype",
      data: [req],
    };
  }
  ,Adddmedicine: function (req) {
    return {
      table: "medicine",
      data: [req],
    };
  }
  ,Addappointment: function (req) {
    return {
      table: "appointment",
      data: [req],
    };
  }
  ,Adddoctordocuments: function (req) {
    return {
      table: "doctordocuments",
      data: [req],
    };
  }
  ,Adddoctorprofessionaldetails: function (req) {
    return {
      table: "doctorprofessionaldetails",
      data: [req],
    };
  }
  ,Adddoctorhospitalmapping: function (req) {
    return {
      table: "doctorhospitalmapping",
      data: [req],
    };
  }
  ,Addpatienthospitalmapping: function (req) {
    return {
      table: "patienthospitalmapping",
      data: [req],
    };
  }
  ,Adddoctorspecializationmapping: function (req) {
    return {
      table: "doctorspecializationmapping",
      data: [req],
    };
  }
  ,Addpatientlogdata: function (req) {
    return {
      table: "patientlogdata",
      data: [req],
    };
  }
  ,Addpatientlocationmapping: function (req) {
    return {
      table: "patientlocationmapping",
      data: [req],
    };
  }
  ,Adddoctorlocationmapping: function (req) {
    return {
      table: "doctorlocationmapping",
      data: [req],
    };
  }
  ,Adduserstype: function (req) {
    return {
      table: "userstype",
      data: [req],
    };
  }
  ,AddChatbotLog: function (req) {
    return {
      table: "chatbot_logs",
      data: [req],
    };
  }

};
