import Swal from "sweetalert2";

const usePasswordValidate = (pass) => {
  if (pass.length <= 8) {
    Swal.fire({
      title: "password is not validate",
      text: "The password must contain at least one letter and at least one number, and the use of any character is allowed",
      icon: "error",
      confirmButtonText: "Ok",
    });

    return false;
  } else return true;
};

export default usePasswordValidate;
