import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import Swal from "sweetalert2"; 
import axios from "axios";
import { API_ENDPOINTS } from "../../../constants/API_ENDPOINTS";

const BackgroundForm = () => {
  const [formData, setFormData] = useState({
    relationWithPatient: "",
    monthlyIncomeOfPatientsFamily: "",
  });

  const [fundraiserId, setFundraiserId] = useState(null);
  const [backgroundId, setBackgroundId] = useState(null);
  const [isEditable, setIsEditable] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fundraiserResponse = await axios.get(
          API_ENDPOINTS.GET_LATEST_FUNDRAISER
        );
        const fundraiserId = fundraiserResponse.data.fundraiserId;
        setFundraiserId(fundraiserId);

        const backgroundResponse = await axios.get(
          API_ENDPOINTS.GET_BACKGROUND_DETAILS_BY_FUNDRAISERID(fundraiserId)
        );

        if (backgroundResponse.data) {
          setFormData({
            relationWithPatient: backgroundResponse.data.relationWithPatient,
            monthlyIncomeOfPatientsFamily:
              backgroundResponse.data.monthlyIncomeOfPatientsFamily,
          });

          setBackgroundId(backgroundResponse.data.backgroundId);
          setIsEditable(false);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setIsEditable(true);
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

   const validateForm = () => {
      if (!formData.relationWithPatient) {
        Swal.fire("Error", "Your relation with patient required", "error");
        return false;
      }
      if (!formData.monthlyIncomeOfPatientsFamily || formData.monthlyIncomeOfPatientsFamily.length <= 0 ){
        Swal.fire("Error", "Income must be greater that 0", "error");
        return false;
      }
      return true;
    };

  const handleSubmit = async () => {

    if (!validateForm()) {
      return
    }

    if (!fundraiserId) {
      Swal.fire("Error", "Fundraiser ID not found. Please create a fundraiser first.", "error");
      return;
    }

    const backgroundData = { ...formData, fundraiserId };

    try {
      let response;
      let successMessage;

      if (backgroundId) {
        response = await axios.put(
          API_ENDPOINTS.GET_BACKGROUND_DETAILS_BY_BACKGROUNDID(backgroundId),
          backgroundData
        );
        successMessage = "Background information updated successfully!";
      } else {
        response = await axios.post(
          API_ENDPOINTS.GET_BACKGROUND_DETAILS,
          backgroundData
        );
        successMessage = "Background information created successfully!";
      }

      Swal.fire("Success", successMessage, "success");

      setBackgroundId(response.data.backgroundId);
      setFormData({
        relationWithPatient: response.data.relationWithPatient,
        monthlyIncomeOfPatientsFamily: response.data.monthlyIncomeOfPatientsFamily,
      });

      setIsEditable(false);
    } catch (error) {
      console.error("Error submitting background information:", error);
      Swal.fire("Error", "Failed to submit background information. Please try again.", "error");
    }
  };

  const handleEdit = () => {
    setIsEditable(true);
  };

  return (
    <div className="form-div">
      <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <FormControl fullWidth>
          <InputLabel>Relation With Patient</InputLabel>
          <Select
            value={formData.relationWithPatient}
            label="Relation With Patient"
            name="relationWithPatient"
            onChange={handleInputChange}
            disabled={!isEditable}
          >
            <MenuItem value="self">Self</MenuItem>
            <MenuItem value="mother">Mother</MenuItem>
            <MenuItem value="father">Father</MenuItem>
            <MenuItem value="brother">Brother</MenuItem>
            <MenuItem value="sister">Sister</MenuItem>
            <MenuItem value="husband">husband</MenuItem>
            <MenuItem value="spouse">Spouse</MenuItem>
            <MenuItem value="son">Son</MenuItem>
            <MenuItem value="daughter">Daughter</MenuItem>
            <MenuItem value="grandfather">Grandfather</MenuItem>
            <MenuItem value="grandmother">Grandmother</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="Monthly Income of Patient's Family"
          name="monthlyIncomeOfPatientsFamily"
          value={formData.monthlyIncomeOfPatientsFamily}
          onChange={handleInputChange}
          fullWidth
          type="number"
          disabled={!isEditable}
        />

        {isEditable ? (
          <Button className="submit-button" onClick={handleSubmit} fullWidth>
            Submit Background Information
          </Button>
        ) : (
          <Button className="submit-button" onClick={handleEdit} fullWidth>
            Edit Background Information
          </Button>
        )}
      </form>
    </div>
  );
};

export default BackgroundForm;
