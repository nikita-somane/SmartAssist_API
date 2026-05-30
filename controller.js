const service = require("./utils");
const nlpService = require("./services/nlp.service");
const aiService = require("./services/ai.service");

const handleError = (err, req, res) => {
  console.log("SQL ERROR:", err);
  res.status(500).json({
    status: "500",
    error: err.sqlMessage || "Unknown SQL Error",
    query: req.body
  });
};

module.exports = {

  AddUsers: async (req, res) => {
    try {
      const existing = await service.GetUsersByMobileNumber({ PhoneNo: req.body.PhoneNo });
      
      if (existing && existing.length > 0) {
        return res.status(400).json({
          status: 400,
          error: "Phone number already exists"
        });
      }

      const data = await service.AddUsers(req.body);
      res.status(201).json(data);

    } catch (err) {
      handleError(err, req, res);
    }
  },

  DeleteUsers: async (req, res) => {
    try {
      const data = await service.DeleteUsers(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  UpdateUsers: async (req, res) => {
    try {
      const data = await service.UpdateUsers(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Login: async (req, res) => {
    try {
      const data = await service.GetUsersByMobileNumberAndPassword(req.body);

      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(401).json({
          status: "401",
          error: "Invalid mobile number or password."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },


   GetUsersByMobileNumber: async (req, res) => {
    try {
      const data = await service.GetUsersByMobileNumber(req.body);

      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "User not found with this mobile number."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetUsersByMobileNumberAndPassword: async (req, res) => {
    try {
      const data = await service.GetUsersByMobileNumberAndPassword(req.body);

      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "User not found with this mobile number."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetUsersByUserId: async (req, res) => {
    try {
      const data = await service.GetUsersByUserId(req.body);

      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "User not found with this UserId."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetUsersByName: async (req, res) => {
    try {
      const data = await service.GetUsersByName(req.body);

      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "User not found with this name."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

    GetUsersTypeByUsersTypeId: async (req, res) => {
    try {
      const data = await service.GetUsersTypeUsersTypeId(req.body);

      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "Users type not found with this UsersTypeId."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetAllUsersType: async (req, res) => {
    try {
      const data = await service.GetAllUsersType(req.body);

      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "No users types found."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetUsersTypeByName: async (req, res) => {
    try {
      const data = await service.GetUsersTypeByName(req.body);

      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "Users type not found with this name."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },
  GetAllUsers: async (req, res) => {
  try {
    const data = await service.GetAllUsers(req.body);

    if (data && data.length > 0) {
      res.status(200).json(data);
    } else {
      res.status(404).json({
        status: "404",
        error: "No users found."
      });
    }
  } catch (err) {
    handleError(err, req, res);
  }
},




  // --------------------------------------------------
  // ADD
  // --------------------------------------------------

  Addlocation: async (req, res) => {
    try {
      const data = await service.Addlocation(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Addhospital: async (req, res) => {
    try {
      const data = await service.Addhospital(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Addspecialist: async (req, res) => {
    try {
      const data = await service.Addspecialist(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Addpatient: async (req, res) => {
    try {
      const data = await service.Addpatient(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Adddoctor: async (req, res) => {
    try {
      const data = await service.Adddoctor(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Adddoctorusermapping: async (req, res) => {
    try {
      const data = await service.Adddoctorusermapping(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Addpatientusermapping: async (req, res) => {
    try {
      const data = await service.Addpatientusermapping(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Adddiseasetype: async (req, res) => {
    try {
      const data = await service.Adddiseasetype(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Adddmedicine: async (req, res) => {
    try {
      const data = await service.Adddmedicine(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Addappointment: async (req, res) => {
    try {
      const data = await service.Addappointment(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Adddoctordocuments: async (req, res) => {
    try {
      const data = await service.Adddoctordocuments(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Adddoctorprofessionaldetails: async (req, res) => {
    try {
      const data = await service.Adddoctorprofessionaldetails(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Adddoctorhospitalmapping: async (req, res) => {
    try {
      const data = await service.Adddoctorhospitalmapping(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Addpatienthospitalmapping: async (req, res) => {
    try {
      const data = await service.Addpatienthospitalmapping(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Adddoctorspecializationmapping: async (req, res) => {
    try {
      const data = await service.Adddoctorspecializationmapping(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Addpatientlogdata: async (req, res) => {
    try {
      const data = await service.Addpatientlogdata(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Addpatientlocationmapping: async (req, res) => {
    try {
      const data = await service.Addpatientlocationmapping(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Adddoctorlocationmapping: async (req, res) => {
    try {
      const data = await service.Adddoctorlocationmapping(req.body);
      res.status(201).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Adduserstype: async (req, res) => {
  try {
    const data = await service.Adduserstype(req.body);
    res.status(201).json(data);
  } catch (err) {
    handleError(err, req, res);
  }
},

AddChatbotLog: async (req, res) => {
  try {
    const data = await service.AddChatbotLog(req.body);
    res.status(201).json(data);
  } catch (err) {
    handleError(err, req, res);
  }
},

  // --------------------------------------------------
  // DELETE 
  // --------------------------------------------------

  Deletelocation: async (req, res) => {
    try {
      const data = await service.Deletelocation(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletehospital: async (req, res) => {
    try {
      const data = await service.Deletehospital(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletespecialist: async (req, res) => {
    try {
      const data = await service.Deletespecialist(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletepatient: async (req, res) => {
    try {
      const data = await service.Deletepatient(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletedoctor: async (req, res) => {
    try {
      const data = await service.Deletedoctor(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletedoctorusermapping: async (req, res) => {
    try {
      const data = await service.Deletedoctorusermapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletepatientusermapping: async (req, res) => {
    try {
      const data = await service.Deletepatientusermapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletediseasetype: async (req, res) => {
    try {
      const data = await service.Deletediseasetype(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletemedicine: async (req, res) => {
    try {
      const data = await service.Deletemedicine(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deleteappointment: async (req, res) => {
    try {
      const data = await service.Deleteappointment(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletedoctordocuments: async (req, res) => {
    try {
      const data = await service.Deletedoctordocuments(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletedoctorprofessionaldetails: async (req, res) => {
    try {
      const data = await service.Deletedoctorprofessionaldetails(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletedoctorhospitalmapping: async (req, res) => {
    try {
      const data = await service.Deletedoctorhospitalmapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletepatienthospitalmapping: async (req, res) => {
    try {
      const data = await service.Deletepatienthospitalmapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletedoctorspecializationmapping: async (req, res) => {
    try {
      const data = await service.Deletedoctorspecializationmapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletepatientlogdata: async (req, res) => {
    try {
      const data = await service.Deletepatientlogdata(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletepatientlocationmapping: async (req, res) => {
    try {
      const data = await service.Deletepatientlocationmapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Deletedoctorlocationmapping: async (req, res) => {
    try {
      const data = await service.Deletedoctorlocationmapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },
  Deleteuserstype: async (req, res) => {
  try {
    const data = await service.Deleteuserstype(req.body);
    res.status(200).json(data);
  } catch (err) {
    handleError(err, req, res);
  }
},
  

  // --------------------------------------------------
  // UPDATE 
  // --------------------------------------------------

  Updatelocation: async (req, res) => {
    try {
      const data = await service.Updatelocation(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatehospital: async (req, res) => {
    try {
      const data = await service.Updatehospital(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatespecialist: async (req, res) => {
    try {
      const data = await service.Updatespecialist(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatepatient: async (req, res) => {
    try {
      const data = await service.Updatepatient(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatedoctor: async (req, res) => {
    try {
      const data = await service.Updatedoctor(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatedoctorusermapping: async (req, res) => {
    try {
      const data = await service.Updatedoctorusermapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatepatientusermapping: async (req, res) => {
    try {
      const data = await service.Updatepatientusermapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatediseasetype: async (req, res) => {
    try {
      const data = await service.Updatediseasetype(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatemedicine: async (req, res) => {
    try {
      const data = await service.Updatemedicine(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updateappointment: async (req, res) => {
    try {
      const data = await service.Updateappointment(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatedoctordocuments: async (req, res) => {
    try {
      const data = await service.Updatedoctordocuments(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatedoctorprofessionaldetails: async (req, res) => {
    try {
      const data = await service.Updatedoctorprofessionaldetails(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatedoctorhospitalmapping: async (req, res) => {
    try {
      const data = await service.Updatedoctorhospitalmapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatepatienthospitalmapping: async (req, res) => {
    try {
      const data = await service.Updatepatienthospitalmapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatedoctorspecializationmapping: async (req, res) => {
    try {
      const data = await service.Updatedoctorspecializationmapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatepatientlogdata: async (req, res) => {
    try {
      const data = await service.Updatepatientlogdata(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatepatientlocationmapping: async (req, res) => {
    try {
      const data = await service.Updatepatientlocationmapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updatedoctorlocationmapping: async (req, res) => {
    try {
      const data = await service.Updatedoctorlocationmapping(req.body);
      res.status(200).json(data);
    } catch (err) {
      handleError(err, req, res);
    }
  },

  Updateuserstype: async (req, res) => {
  try {
    const data = await service.Updateuserstype(req.body);
    res.status(200).json(data);
  } catch (err) {
    handleError(err, req, res);
  }
},

    // -----------------------------
  // LOCATION
  // -----------------------------
  GetLocationByLocationId: async (req, res) => {
    try {
      const data = await service.GetLocationByLocationId(req.body);
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "Location not found with this LocationId."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetLocationByCity: async (req, res) => {
    try {
      const data = await service.GetLocationByCity(req.body);
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "No locations found for this city."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetAllLocations: async (req, res) => {
    try {
      const data = await service.GetAllLocations();
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "No locations found."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetLocationByUserId: async (req, res) => {
  try {
    const { UserId } = req.body;

    const data = await service.GetLocationByUserId(UserId);

    if (data && data.length > 0) {
      res.status(200).json(data);
    } else {
      res.status(404).json({
        status: "404",
        error: "No locations found for this user."
      });
    }
  } catch (err) {
    handleError(err, req, res);
  }
},

  // -----------------------------
  // HOSPITAL
  // -----------------------------
  GetHospitalByHospitalId: async (req, res) => {
    try {
      const data = await service.GetHospitalByHospitalId(req.body);
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "Hospital not found with this HospitalId."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetHospitalByLocationId: async (req, res) => {
    try {
      const data = await service.GetHospitalByLocationId(req.body);
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "No hospitals found for this LocationId."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetHospitalByName: async (req, res) => {
    try {
      const data = await service.GetHospitalByName(req.body);
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "Hospital not found with this name."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetHospitalByType: async (req, res) => {
    try {
      const data = await service.GetHospitalByType(req.body);
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "No hospitals found for this type."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetAllHospitals: async (req, res) => {
    try {
      const data = await service.GetAllHospitals();
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "No hospitals found."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetHospitalWithLocationByHospitalId: async (req, res) => {
    try {
      const data = await service.GetHospitalWithLocationByHospitalId(req.body);
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "Hospital with location not found."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetHospitalWithLocationByCity: async (req, res) => {
    try {
      const data = await service.GetHospitalWithLocationByCity(req.body);
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "No hospitals found in this city."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  // -----------------------------
  // SPECIALISTS
  // -----------------------------
  GetSpecialistBySpecialistId: async (req, res) => {
    try {
      const data = await service.GetSpecialistBySpecialistId(req.body);
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "Specialist not found with this SpecialistId."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetSpecialistBySpecialistType: async (req, res) => {
    try {
      const data = await service.GetSpecialistBySpecialistType(req.body);
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "No specialists found for this type."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  GetAllSpecialists: async (req, res) => {
    try {
      const data = await service.GetAllSpecialists();
      if (data && data.length > 0) {
        res.status(200).json(data);
      } else {
        res.status(404).json({
          status: "404",
          error: "No specialists found."
        });
      }
    } catch (err) {
      handleError(err, req, res);
    }
  },

  // -----------------------------
  // DOCTOR USER MAPPING
  // -----------------------------
  GetDoctorUserMappingByDoctorUserMappingId: async (req, res) => {
    try {
      const data = await service.GetDoctorUserMappingByDoctorUserMappingId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorUserMappingByUserId: async (req, res) => {
    try {
      const data = await service.GetDoctorUserMappingByUserId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorUserMappingByDoctorId: async (req, res) => {
    try {
      const data = await service.GetDoctorUserMappingByDoctorId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllDoctorUserMappings: async (req, res) => {
    try {
      const data = await service.GetAllDoctorUserMappings();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mappings found." });
    } catch (err) { handleError(err, req, res); }
  },

  // -----------------------------
  // PATIENT USER MAPPING
  // -----------------------------
  GetPatientUserMappingByPatientUserMappingId: async (req, res) => {
    try {
      const data = await service.GetPatientUserMappingByPatientUserMappingId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientUserMappingByUserId: async (req, res) => {
    try {
      const data = await service.GetPatientUserMappingByUserId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientUserMappingByPatientId: async (req, res) => {
    try {
      const data = await service.GetPatientUserMappingByPatientId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientUserMappingByUserIdAndPatientId: async (req, res) => {
    try {
      const data = await service.GetPatientUserMappingByUserIdAndPatientId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllPatientUserMappings: async (req, res) => {
    try {
      const data = await service.GetAllPatientUserMappings();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mappings found." });
    } catch (err) { handleError(err, req, res); }
  },

  // -----------------------------
  // DOCTOR HOSPITAL MAPPING
  // -----------------------------
  GetDoctorHospitalMappingByDoctorHospitalMappingId: async (req, res) => {
    try { const data = await service.GetDoctorHospitalMappingByDoctorHospitalMappingId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorHospitalMappingByDoctorId: async (req, res) => {
    try { const data = await service.GetDoctorHospitalMappingByDoctorId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorHospitalMappingByHospitalId: async (req, res) => {
    try { const data = await service.GetDoctorHospitalMappingByHospitalId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorHospitalMappingByAvailableTimeSlots: async (req, res) => {
    try { const data = await service.GetDoctorHospitalMappingByAvailableTimeSlots(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllDoctorHospitalMappings: async (req, res) => {
    try { const data = await service.GetAllDoctorHospitalMappings();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mappings found." });
    } catch (err) { handleError(err, req, res); }
  },

    // -----------------------------
  // PATIENT HOSPITAL MAPPING
  // -----------------------------
  GetPatientHospitalMappingByPatientHospitalMappingId: async (req, res) => {
    try {
      const data = await service.GetPatientHospitalMappingByPatientHospitalMappingId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientHospitalMappingByHospitalId: async (req, res) => {
    try {
      const data = await service.GetPatientHospitalMappingByHospitalId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mappings found for this HospitalId." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientHospitalMappingByPatientId: async (req, res) => {
    try {
      const data = await service.GetPatientHospitalMappingByPatientId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mappings found for this PatientId." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientHospitalMappingByDateOfAdmission: async (req, res) => {
    try {
      const data = await service.GetPatientHospitalMappingByDateOfAdmission(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mappings found for this admission date." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientHospitalMappingByDateOfDischarge: async (req, res) => {
    try {
      const data = await service.GetPatientHospitalMappingByDateOfDischarge(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mappings found for this discharge date." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllPatientHospitalMappings: async (req, res) => {
    try {
      const data = await service.GetAllPatientHospitalMappings();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No patient-hospital mappings found." });
    } catch (err) { handleError(err, req, res); }
  },

  // -----------------------------
  // DISEASE TYPE
  // -----------------------------
  GetDiseaseByDiseaseId: async (req, res) => {
    try {
      const data = await service.GetDiseaseByDiseaseId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Disease not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDiseaseByDiseaseName: async (req, res) => {
    try {
      const data = await service.GetDiseaseByDiseaseName(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Disease not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllDiseases: async (req, res) => {
    try {
      const data = await service.GetAllDiseases();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No diseases found." });
    } catch (err) { handleError(err, req, res); }
  },

  // -----------------------------
  // DOCTOR SPECIALIZATION MAPPING
  // -----------------------------
  GetDoctorSpecializationMappingByDoctorSpecializationMappingId: async (req, res) => {
    try {
      const data = await service.GetDoctorSpecializationMappingByDoctorSpecializationMappingId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorSpecializationMappingByDoctorId: async (req, res) => {
    try {
      const data = await service.GetDoctorSpecializationMappingByDoctorId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorSpecializationMappingBySpecialistId: async (req, res) => {
    try {
      const data = await service.GetDoctorSpecializationMappingBySpecialistId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorSpecializationMappingByHighGrade: async (req, res) => {
    try {
      const data = await service.GetDoctorSpecializationMappingByHighGrade(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorSpecializationMappingByLowGrade: async (req, res) => {
    try {
      const data = await service.GetDoctorSpecializationMappingByLowGrade(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorSpecializationMappingByExperienceYears: async (req, res) => {
    try {
      const data = await service.GetDoctorSpecializationMappingByExperienceYears(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllDoctorSpecializationMappings: async (req, res) => {
    try {
      const data = await service.GetAllDoctorSpecializationMappings();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mappings found." });
    } catch (err) { handleError(err, req, res); }
  },

  // -----------------------------
  // PATIENT LOG DATA
  // -----------------------------
  GetPatientLogDataByPatientLogDataLogId: async (req, res) => {
    try {
      const data = await service.GetPatientLogDataByPatientLogDataLogId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Log data not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientLogDataByUserId: async (req, res) => {
    try {
      const data = await service.GetPatientLogDataByUserId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No log data found for this user." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientLogDataByPatientId: async (req, res) => {
    try {
      const data = await service.GetPatientLogDataByPatientId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No log data found for this patient." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientLogDataByDoctorId: async (req, res) => {
    try {
      const data = await service.GetPatientLogDataByDoctorId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No log data found for this doctor." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientLogDataByHospitalId: async (req, res) => {
    try {
      const data = await service.GetPatientLogDataByHospitalId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No log data found for this hospital." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientLogDataBySpecialistId: async (req, res) => {
    try {
      const data = await service.GetPatientLogDataBySpecialistId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No log data found for this specialist." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientLogDataByDiseaseId: async (req, res) => {
    try {
      const data = await service.GetPatientLogDataByDiseaseId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No log data found for this disease." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientLogDataByMedicineId: async (req, res) => {
    try {
      const data = await service.GetPatientLogDataByMedicineId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No log data found for this medicine." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientLogDataByAppointmentId: async (req, res) => {
    try {
      const data = await service.GetPatientLogDataByAppointmentId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No log data found for this appointment." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientLogDataByDate: async (req, res) => {
    try {
      const data = await service.GetPatientLogDataByDate(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No log data found for this date." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllPatientLogData: async (req, res) => {
    try {
      const data = await service.GetAllPatientLogData();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No patient log data found." });
    } catch (err) { handleError(err, req, res); }
  },

  // -----------------------------
  // PATIENT LOCATION MAPPING
  // -----------------------------
  GetPatientLocationMappingByPatientLocationMappingId: async (req, res) => {
    try {
      const data = await service.GetPatientLocationMappingByPatientLocationMappingId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientLocationMappingByPatientId: async (req, res) => {
    try {
      const data = await service.GetPatientLocationMappingByPatientId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mapping found for this patient." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientLocationMappingByLocationId: async (req, res) => {
    try {
      const data = await service.GetPatientLocationMappingByLocationId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mapping found for this location." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllPatientLocationMappings: async (req, res) => {
    try {
      const data = await service.GetAllPatientLocationMappings();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No patient-location mappings found." });
    } catch (err) { handleError(err, req, res); }
  },

  // -----------------------------
  // DOCTOR LOCATION MAPPING
  // -----------------------------
  GetDoctorLocationMappingByDoctorLocationMappingId: async (req, res) => {
    try {
      const data = await service.GetDoctorLocationMappingByDoctorLocationMappingId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Mapping not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorLocationMappingByDoctorId: async (req, res) => {
    try {
      const data = await service.GetDoctorLocationMappingByDoctorId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mapping found for this doctor." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorLocationMappingByLocationId: async (req, res) => {
    try {
      const data = await service.GetDoctorLocationMappingByLocationId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No mapping found for this location." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllDoctorLocationMappings: async (req, res) => {
    try {
      const data = await service.GetAllDoctorLocationMappings();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No doctor-location mappings found." });
    } catch (err) { handleError(err, req, res); }
  },

  // -----------------------------
  // MEDICINE
  // -----------------------------
  GetMedicineByMedicineId: async (req, res) => {
    try {
      const data = await service.GetMedicineByMedicineId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Medicine not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetMedicineByMedicineName: async (req, res) => {
    try {
      const data = await service.GetMedicineByMedicineName(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Medicine not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetMedicineByDiseaseId: async (req, res) => {
    try {
      const data = await service.GetMedicineByDiseaseId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No medicines found for this disease." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllMedicines: async (req, res) => {
    try {
      const data = await service.GetAllMedicines();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No medicines found." });
    } catch (err) { handleError(err, req, res); }
  },

  // -----------------------------
  // PATIENT
  // -----------------------------
  GetPatientByPatientId: async (req, res) => {
    try {
      const data = await service.GetPatientByPatientId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Patient not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetPatientByPatientName: async (req, res) => {
    try {
      const data = await service.GetPatientByPatientName(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Patient not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllPatients: async (req, res) => {
    try {
      const data = await service.GetAllPatients();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No patients found." });
    } catch (err) { handleError(err, req, res); }
  },

  // -----------------------------
  // APPOINTMENT
  // -----------------------------
  GetAppointmentByAppointmentId: async (req, res) => {
    try {
      const data = await service.GetAppointmentByAppointmentId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Appointment not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAppointmentByUserId: async (req, res) => {
    try {
      const data = await service.GetAppointmentByUserId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No appointments found for this user." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAppointmentByDoctorId: async (req, res) => {
    try {
      const data = await service.GetAppointmentByDoctorId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No appointments found for this doctor." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAppointmentByHospitalId: async (req, res) => {
    try {
      const data = await service.GetAppointmentByHospitalId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No appointments found for this hospital." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAppointmentByPatientId: async (req, res) => {
    try {
      const data = await service.GetAppointmentByPatientId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No appointments found for this patient." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAppointmentByDate: async (req, res) => {
    try {
      const data = await service.GetAppointmentByDate(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No appointments found for this date." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAppointmentByTimeSlot: async (req, res) => {
    try {
      const data = await service.GetAppointmentByTimeSlot(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No appointments found for this time slot." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAppointmentByStatus: async (req, res) => {
    try {
      const data = await service.GetAppointmentByStatus(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No appointments found for this status." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAppointmentByCreatedAt: async (req, res) => {
    try {
      const data = await service.GetAppointmentByCreatedAt(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No appointments found for this creation date." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllAppointments: async (req, res) => {
    try {
      const data = await service.GetAllAppointments();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No appointments found." });
    } catch (err) { handleError(err, req, res); }
  },
// -----------------------------
  // DOCTOR
  // -----------------------------
  GetDoctorByDoctorId: async (req, res) => {
    try {
      const data = await service.GetDoctorByDoctorId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Doctor not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorByDoctorName: async (req, res) => {
    try {
      const data = await service.GetDoctorByDoctorName(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Doctor not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllDoctors: async (req, res) => {
    try {
      const data = await service.GetAllDoctors();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No doctors found." });
    } catch (err) { handleError(err, req, res); }
  },

  // -----------------------------
  // DOCTOR DOCUMENTS
  // -----------------------------
  GetDoctorDocumentByDoctorDocumentId: async (req, res) => {
    try {
      const data = await service.GetDoctorDocumentByDoctorDocumentId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "Document not found." });
    } catch (err) { handleError(err, req, res); }
  },

  GetDoctorDocumentsByDoctorId: async (req, res) => {
    try {
      const data = await service.GetDoctorDocumentsByDoctorId(req.body);
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No documents found for this doctor." });
    } catch (err) { handleError(err, req, res); }
  },

  GetAllDoctorDocuments: async (req, res) => {
    try {
      const data = await service.GetAllDoctorDocuments();
      if (data && data.length > 0) res.status(200).json(data);
      else res.status(404).json({ status: "404", error: "No doctor documents found." });
    } catch (err) { handleError(err, req, res); }
  },

GetDoctorProfessionalDetailsByDoctorProfessionalDetailsId: async (req, res) => {
  try {
    const data = await service.GetDoctorProfessionalDetailsById(req.body);

    if (data && data.length > 0) {
      res.status(200).json(data);
    } else {
      res.status(404).json({
        status: "404",
        error: "DoctorProfessionalDetails not found with this ID."
      });
    }
  } catch (err) {
    handleError(err, req, res);
  }
},

GetDoctorProfessionalDetailsByDoctorId: async (req, res) => {
  try {
    const data = await service.GetDoctorProfessionalDetailsByDoctorId(req.body);

    if (data && data.length > 0) {
      res.status(200).json(data);
    } else {
      res.status(404).json({
        status: "404",
        error: "DoctorProfessionalDetails not found for this DoctorId."
      });
    }
  } catch (err) {
    handleError(err, req, res);
  }
},

GetDoctorProfessionalDetailsBySpecialistId: async (req, res) => {
  try {
    const data = await service.GetDoctorProfessionalDetailsBySpecialistId(req.body);

    if (data && data.length > 0) {
      res.status(200).json(data);
    } else {
      res.status(404).json({
        status: "404",
        error: "DoctorProfessionalDetails not found for this SpecialistId."
      });
    }
  } catch (err) {
    handleError(err, req, res);
  }
},

GetAllDoctorProfessionalDetails: async (req, res) => {
  try {
    const data = await service.GetAllDoctorProfessionalDetails();

    if (data && data.length > 0) {
      res.status(200).json(data);
    } else {
      res.status(404).json({
        status: "404",
        error: "No DoctorProfessionalDetails found."
      });
    }
  } catch (err) {
    handleError(err, req, res);
  }
},
GetChatbotLogByUserId: async (req, res) => {
  try {
    const data = await service.GetChatbotLogByUserId(req.body);

    if (data && data.length > 0) {
      res.status(200).json(data);
    } else {
      res.status(404).json({
        status: "404",
        error: "No chatbot logs found for this user."
      });
    }

  } catch (err) {
    handleError(err, req, res);
  }
},

// -----------------------------
// CHATBOT
// -----------------------------
Chatbot: async (req, res) => {
  try {
    const message = req.body.message;
    const intent = await nlpService.detectIntent(message);

    let reply = "";
    let data = null;

    switch (intent) {
      case "HELLO":
        reply = "Hello! I am your SmartCure AI medical chatbot. How can I help you today?";
        break;

      case "BOOK_APPOINTMENT":
        reply = "Sure, which specialist do you need?";
        break;

      case "SEARCH_DOCTOR":
        data = await service.GetAllDoctors();
        reply = "Here are available doctors";
        break;

      case "SEARCH_HOSPITAL":
        data = await service.GetAllHospitals();
        reply = "Here are available hospitals";
        break;

      case "NONE":
      default:
        try {
          // AI fallback
          reply = await aiService.askAI(message);
        } catch (aiError) {
          console.log("AI Error:", aiError);
          reply = "Sorry, I could not understand your question. Please consult a doctor.";
        }
    }

    res.json({
      reply,
      data
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: "Server error"
    });
  }
}

};
