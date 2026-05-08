import data from "../../../../assets/loadingtruck.json";
import Lottie from "react-lottie-player";

interface LoadingTruckProps {
  size?: "full" | "half" | "quarter";
}

const LoadingTruckComponent = ({ size = "full" }: LoadingTruckProps) => {
  const sizeClass = {
    full: "w-full",
    half: "w-1/2",
    quarter: "w-1/4",
  }[size];

  return (
    <div className={`${sizeClass} h-full flex justify-center align-center`}>
      <Lottie
        loop
        animationData={data}
        play
        className="m-auto w-100 lg:w-1/2"
      />
    </div>
  );
};
export default LoadingTruckComponent;
