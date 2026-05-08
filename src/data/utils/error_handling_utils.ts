import Swal from "sweetalert2";
import { ErrorEntities } from "../../domain/entities/global/ErrorEntities";

export const ErrorHandlingUtils = (err: ErrorEntities) => {
  Swal.fire({
    title: err.status,
    text: err.message,
    icon: "error",
    // timer: 4000,
    showConfirmButton: true,
  });
};
