import Swal from "sweetalert2";

const useEmailValidate = (email) => {
  const emailPattern = new RegExp("([A-Za-z0-9]+[.-_])*[A-Za-z0-9]+@[A-Za-z0-9-]+(\.[A-Z|a-z]{2,})+");

  if (emailPattern.test(email) === false) {
    Swal.fire({
      title: "Error!",
      text: "email is not validate :(",
      icon: "error",
      confirmButtonText: "Ok",
    });

    return false;
  } else return true;
};

export default useEmailValidate;
