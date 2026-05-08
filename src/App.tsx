import { Route, Routes } from "react-router-dom";
import LoginPage from "./presentation/page/LoginPage";
import DashboardPage from "./presentation/page/DashboardPage";
import BoardLayout from "./presentation/components/Molecule/Board/BoardComponent";
import UserPage from "./presentation/page/UserPage";
import PortofolioPage from "./presentation/page/MasterData/PortofolioPage";
import SubPortofolioPage from "./presentation/page/MasterData/SubPortoPage";
import JasaPage from "./presentation/page/MasterData/JasaPage";
import MenuPage from "./presentation/page/Menu/MenuPage";
import OrderPage from "./presentation/page/Order/OrderPage";
import FormPage from "./presentation/page/Menu/FormPage";
import ContractPage from "./presentation/page/Contract";
import CertificatePage from "./presentation/page/Order/CertificatePage";
import NotFoundPage from "./presentation/page/NotFoundPage";
import CertificateMasterPage from "./presentation/page/Menu/CertificateMasterPage";
import CertificateCreateMasterPage from "./presentation/page/Menu/CertificateCreateMasterPage";
import ListCertificatePage from "./presentation/page/Order/ListCertificatePage";
import CreateDataInspectionPage from "./presentation/page/Order/CreateDataInspectionPage";
import InspeksiPage from "./presentation/page/Order/InspeksiPage";
import InspeksiUserPage from "./presentation/page/inspeksi/InspeksiPage";
import PermissionPage from "./presentation/page/Permission/PermissionPage";
import PermissionDetailPage from "./presentation/page/Permission/PermissionDetailPage";
import DetailLogPage from "./presentation/page/Menu/DetailLogPage";
import DetailExcelMenuPage from "./presentation/page/Menu/DetailExcelMenu";
import AuthMiddleware from "./middleware/AuthMiddleware";
import ScheduleMonthlyPage from "./presentation/page/Supervisi/ScheduleMonthlyPage";
import ScheduleYearlyPage from "./presentation/page/Supervisi/ScheduleYearlyPage";
import { registerLocale } from "react-datepicker";
import { id } from "date-fns/locale/id"; // 🇮🇩 Indonesian locale
import ScheduleYearlySettingPage from "./presentation/page/Supervisi/ScheduleYearlySettingPage";
import MailPage from "./presentation/page/MailPage";

function App() {
  registerLocale("id", id);

  return (
    <Routes>
      <Route path="/" element={<MailPage />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/test" />
      <Route element={<AuthMiddleware />}>
        <Route path="/" element={<BoardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/user" element={<UserPage />} />
          <Route path="/portofolio" element={<PortofolioPage />} />
          <Route path="/sub-portofolio" element={<SubPortofolioPage />} />
          <Route path="/jasa" element={<JasaPage />} />
          <Route path="/worksheet" element={<MenuPage />} />
          <Route path="/inspeksi" element={<InspeksiUserPage />} />
          <Route path="/inspeksi/:id" element={<InspeksiPage />} />
          <Route
            path="/inspeksi/:id/certificate/create"
            element={<CertificatePage />}
          />
          <Route
            path="/inspeksi/:id/certificate"
            element={<ListCertificatePage />}
          />
          <Route
            path="/inspeksi/:id/create"
            element={<CreateDataInspectionPage />}
          />

          <Route
            path="/inspeksi/:id/edit"
            element={<CreateDataInspectionPage />}
          />

          <Route path="/worksheet/:id" element={<FormPage />} />
          <Route path="/worksheet/:id/log" element={<DetailLogPage />} />
          <Route
            path="/worksheet/:id/excel-field"
            element={<DetailExcelMenuPage />}
          />

          <Route
            path="/worksheet/:id/certificate"
            element={<CertificateMasterPage />}
          />
          <Route
            path="/worksheet/:id/certificate/create"
            element={<CertificateCreateMasterPage />}
          />
          <Route path="/contract" element={<ContractPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/order/:id" element={<InspeksiPage />} />
          <Route
            path="/order/:id/certificate/create"
            element={<CertificatePage />}
          />
          <Route
            path="/order/:id/certificate"
            element={<ListCertificatePage />}
          />
          <Route
            path="/order/:id/create"
            element={<CreateDataInspectionPage />}
          />

          <Route
            path="/order/:id/edit"
            element={<CreateDataInspectionPage />}
          />
          <Route path="/permission" element={<PermissionPage />} />
          <Route path="/permission/:id" element={<PermissionDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route
            path="/order/:id/edit"
            element={<CreateDataInspectionPage />}
          />
          <Route path="/permission" element={<PermissionPage />} />
          <Route path="/permission/:id" element={<PermissionDetailPage />} />

          <Route path="/supervisi-tahunan" element={<ScheduleYearlyPage />} />
          <Route
            path="/supervisi-tahunan/create"
            element={<ScheduleYearlySettingPage />}
          />
          <Route
            path="/supervisi-tahunan/:id"
            element={<ScheduleYearlySettingPage />}
          />
          <Route path="/supervisi-bulanan" element={<ScheduleMonthlyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
