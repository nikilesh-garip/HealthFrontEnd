import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import PatientDashboard from "./pages/PatientDashboard.jsx";
import DoctorDashboard from "./pages/DoctorDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AppointmentBooking from "./pages/AppointmentBooking.jsx";
import PrescriptionUpload from "./pages/PrescriptionUpload.jsx";
import PatientOrders from "./pages/PatientOrders.jsx";
import ReminderSettings from "./pages/ReminderSettings.jsx";
import AiChat from "./pages/AiChat.jsx";
import DoctorSchedule from "./pages/DoctorSchedule.jsx";
import DoctorPrescriptions from "./pages/DoctorPrescriptions.jsx";
import DoctorRecords from "./pages/DoctorRecords.jsx";
import AdminUsers from "./pages/AdminUsers.jsx";
import AdminDoctors from "./pages/AdminDoctors.jsx";
import AdminMedicines from "./pages/AdminMedicines.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/patient" element={<PatientDashboard />} />
      <Route path="/patient/appointments" element={<AppointmentBooking />} />
      <Route path="/patient/prescriptions" element={<PrescriptionUpload />} />
      <Route path="/patient/orders" element={<PatientOrders />} />
      <Route path="/patient/reminders" element={<ReminderSettings />} />
      <Route path="/patient/chat" element={<AiChat />} />
      <Route path="/doctor" element={<DoctorDashboard />} />
      <Route path="/doctor/schedule" element={<DoctorSchedule />} />
      <Route path="/doctor/prescriptions" element={<DoctorPrescriptions />} />
      <Route path="/doctor/records" element={<DoctorRecords />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/users" element={<AdminUsers />} />
      <Route path="/admin/doctors" element={<AdminDoctors />} />
      <Route path="/admin/medicines" element={<AdminMedicines />} />
    </Routes>
  );
}
