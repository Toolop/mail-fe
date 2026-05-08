import data from "../../../../assets/warning.json";
import Lottie from "react-lottie-player";

interface WarningProps {
  size?: "full" | "half" | "quarter";
  title?: string;
}

const WarningComponent = ({
  size = "full",
  title = "You are not authorized to view this page",
}: WarningProps) => {
  const sizeClass = {
    full: "w-full",
    half: "w-1/2",
    quarter: "w-1/4",
  }[size];

  return (
    <div
      className={`${sizeClass} h-full flex flex-col gap-5 justify-center items-center p-5`}
    >
      <Lottie
        loop
        animationData={data}
        play
        className="m-auto w-100 lg:w-1/2"
      />
      {title && <h5 className="text-primar">{title}</h5>}
    </div>
  );
};
export default WarningComponent;
