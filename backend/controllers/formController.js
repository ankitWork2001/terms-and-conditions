import Form from "../database/Schema/Form.js";

export const submitForm = async (req, res) => {
  try {
    const { name, email, phone, type, description } = req.body;
    if (!name || !email || !phone || !type) {
      return res
        .status(400)
        .json({ message: "All required fields must be filled" });
    }
    const existingForm = await Form.findOne({ email });
    if (existingForm) {
      return res
        .status(400)
        .json({ message: "A form with this email already exists" });
    }
    const newForm = new Form({ name, email, phone, type, description });
    await newForm.save();
    res
      .status(201)
      .json({ message: "Form submitted successfully", form: newForm });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error submitting form", error: error.message });
  }
};

export const getForms = async (req, res) => {
    try {
        const forms = await Form.find();
        res.status(200).json({ forms });
    } catch (error) {
        res.status(500).json({ message: "Error retrieving forms", error: error.message });
    }
};