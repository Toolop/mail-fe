import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { routePageName } from "../../redux/actions/pageActions";
import Breadcrumbs from "../components/Molecule/Board/BreadCumbsComponent";
import { breadcrumbDataContract } from "../../data/utils/data/BreadCumbsData";

const ContractPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(routePageName("Contract"));
  }, [dispatch]);

  return (
    <div className="flex flex-col gap-5 w-full rounded-2xl ">
      <Breadcrumbs paths={breadcrumbDataContract} />
      <div className="w-full h-fit lg:h-full p-5  bg-surface dark:bg-darksurface1">
        Contract
      </div>
    </div>
  );
};

export default ContractPage;
