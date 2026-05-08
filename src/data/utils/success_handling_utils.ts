import Swal from "sweetalert2";
import { SuccessEntities } from "../../domain/entities/global/ResponseSuccess";

export const SuccessHandlingUtils = (res: SuccessEntities) => {
  Swal.fire({
    title: res.status,
    text: res.message,
    icon: "success",
    showConfirmButton: false,
    timer: 1500,
  });
};
