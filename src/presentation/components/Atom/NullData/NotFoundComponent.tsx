import data from "../../../../assets/notfound.json";
import Lottie from "react-lottie-player";

const NotFoundComponent = () => {
  return (
    <div className="w-full h-full flex justify-center align-center ">
      <Lottie
        loop
        animationData={data}
        play
        className="m-auto w-100 lg:w-1/2"
      />
    </div>
  );
};
export default NotFoundComponent;
