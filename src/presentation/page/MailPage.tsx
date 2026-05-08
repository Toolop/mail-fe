import styled from "styled-components";
import ButtonComponent from "../components/Atom/Button/LoadingButton";
import { ModalHooks } from "../hooks/global/ModalHooks";
import ModalComponent from "../components/Atom/Modal/ModalComponent";
import MailForm from "../components/Molecule/Form/MailForm";
import { MailHooks } from "../hooks/MailHooks";
import { MappingMailMolecule } from "../components/Molecule/Mapping/MappingMail";
import writeImage from "../../assets/write.png";
import { useEffect } from "react";
import UserNameForm from "../components/Molecule/Form/UsernameForm";

const MailPage = () => {
  const user = localStorage.getItem("username");

  const {
    data,
    addData,
    loading,
    detailData,
    setDetailData,
    editData,
    setSearch,
    deleteData,
    createModal,
    createModalOpen,

    editModal,
    editModalOpen,
  } = MailHooks(user || "");

  const {
    isModalHooksOpen: usernaNameModal,
    ModalHooksOpen: setUsernameModal,
  } = ModalHooks();
  const {
    isModalHooksOpen: statusDetailModal,
    ModalHooksOpen: detailModalOpen,
  } = ModalHooks();

  useEffect(() => {
    if (!user) {
      setUsernameModal();
    } else {
      setSearch(user);
    }
  }, [user]);

  return (
    <div className="w-full h-screen bg-[#FDF4EE] p-5">
      <div className="w-full flex items-center justify-between">
        {" "}
        <h2>From ISB </h2>
        <div className="w-fit">
          <ButtonComponent
            loading={false}
            onClick={createModal}
            color="transparent"
          >
            <div className="flex justify-center items-center">
              <img src={writeImage} alt="" className="w-10" />
              <p className="text-black"> Tulis Surat</p>
            </div>
          </ButtonComponent>
        </div>
      </div>

      <div className="flex gap-10 rounded-lg flex-wrap text-start justify-center lg:justify-start items-center">
        <div className="border-b border-gray-200 dark:border-gray-700 w-full">
          {/* <div className="flex flex-wrap -mb-px text-sm font-medium text-center text-gray-500 dark:text-gray-400 gap-2">
            {tabsData.map((tab, idx) => {
              return (
                <button
                  key={idx}
                  className={`inline-flex items-center justify-center gap-2 py-2 px-1 border-b-2 rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300 group transition-colors duration-300 ${
                    idx === activeTabIndex
                      ? "primary text-primary border-primary"
                      : "border-transparent hover:border-gray-200"
                  }`}
                  // Change the active tab on click.
                  onClick={() => setActiveTabIndex(idx)}
                >
                  {tab.icon && (
                    <IconRenderer iconSet="fa" iconName={tab.icon} />
                  )}

                  {tab.label}
                </button>
              );
            })}
          </div> */}
        </div>
        {data &&
          data.map((item) => (
            <div className="flex flex-col items-center justify-center">
              <StyledWrapper>
                <div
                  className="letter-image"
                  onClick={() => {
                    setDetailData(item);
                    if (item.from === user) {
                      editModal();
                    } else {
                      detailModalOpen();
                    }
                  }}
                >
                  <div className="animated-mail relative">
                    <div
                      className={`absolute w-[24px] h-[24px] bg-red-400 rounded-full top-[87px] left-[88px] z-50`}
                    ></div>
                    <div className={`back-fold bg-red-100`} />
                    <div className="letter bg-white">
                      <div
                        className="letter-border"
                        style={{
                          background: `repeating-linear-gradient(-45deg, ${"#dbeafe"} 0, ${"#dbeafe"} 8px, transparent 8px, transparent 18px)`,
                        }}
                      />
                      <div className={`letter-title bg-red-100`} />
                      <div className={`letter-context bg-red-200`} />
                      <div className={`letter-stamp bg-red-100`}>
                        <div className={`letter-stamp-inner bg-red-200`} />
                      </div>
                    </div>
                    <div
                      className={`top-fold border-t-red-300 border-r-transparent border-b-transparent border-l-transparent`}
                    />
                    <div
                      className={`body  border-b-red-100 border-r-transparent border-t-transparent border-l-transparent`}
                    />
                    <div
                      className={`left-fold border-l-red-200 border-b-transparent border-t-transparent border-r-transparent`}
                    />
                  </div>
                </div>
              </StyledWrapper>
              <div className="w-full bg-red-100 text-center rounded-lg">
                <p>{item.from}</p>
              </div>
            </div>
          ))}
      </div>
      <ModalComponent
        isOpen={createModalOpen}
        onClose={createModal}
        title={"Tulis Surat"}
      >
        <MailForm loading={loading} data={undefined} onSubmit={addData} />
      </ModalComponent>
      <ModalComponent
        isOpen={editModalOpen}
        onClose={editModal}
        title={"Edit Surat"}
      >
        <MailForm
          loading={loading}
          data={detailData}
          onSubmit={editData}
          deleteForm={deleteData}
        />
      </ModalComponent>

      <ModalComponent
        isOpen={usernaNameModal}
        onClose={setUsernameModal}
        title={"Nama Kamu"}
        canClose={true}
      >
        <UserNameForm
          onSubmit={(value: any) => {
            localStorage.setItem("username", value.Nama);
            setUsernameModal();
          }}
        />
      </ModalComponent>

      <ModalComponent
        isOpen={statusDetailModal}
        onClose={detailModalOpen}
        title={`Surat dari ${detailData && detailData.from}`}
      >
        <div className="w-full">
          {" "}
          {detailData && <MappingMailMolecule data={detailData} />}
        </div>
      </ModalComponent>
    </div>
  );
};
const StyledWrapper = styled.div`
  .letter-image {
    width: 200px;
    height: 200px;
    cursor: pointer;
  }

  .animated-mail {
    height: 150px;
    width: 200px;
    -webkit-transition: 0.4s;
    -moz-transition: 0.4s;
    transition: 0.4s;

    .body {
      position: absolute;
      bottom: 0;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 0 0 100px 200px;
      z-index: 2;
      border-radius: 0 0 5% 0;
    }

    .top-fold {
      position: absolute;
      top: 50px;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 50px 100px 0 100px;
      -webkit-transform-origin: 50% 0%;
      -webkit-transition: transform 0.4s 0.4s, z-index 0.2s 0.4s;
      -moz-transform-origin: 50% 0%;
      -moz-transition: transform 0.4s 0.4s, z-index 0.2s 0.4s;
      transform-origin: 50% 0%;
      transition: transform 0.4s 0.4s, z-index 0.2s 0.4s;
      z-index: 2;
    }

    .back-fold {
      position: absolute;
      bottom: 0;
      width: 200px;
      height: 100px;
      z-index: 0;
      border-radius: 0% 0% 10% 10%;
    }

    .left-fold {
      position: absolute;
      bottom: 0;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 50px 0 50px 100px;
      z-index: 2;
      border-radius: 0 0 0 5%;
    }

    .letter {
      left: 20px;
      bottom: 0px;
      position: absolute;
      width: 160px;
      height: 60px;
      z-index: 1;
      overflow: hidden;
      -webkit-transition: 0.4s 0.2s;
      -moz-transition: 0.4s 0.2s;
      transition: 0.4s 0.2s;

      .letter-border {
        height: 10px;
        width: 100%;
      }

      .letter-title {
        margin-top: 10px;
        margin-left: 5px;
        height: 10px;
        width: 40%;
      }
      .letter-context {
        margin-top: 10px;
        margin-left: 5px;
        height: 10px;
        width: 20%;
      }

      .letter-stamp {
        margin-top: 30px;
        margin-left: 120px;
        border-radius: 100%;
        height: 30px;
        width: 30px;
        opacity: 0.3;
      }
    }
  }

  .shadow {
    position: absolute;
    top: 200px;
    left: 50%;
    width: 400px;
    height: 30px;
    transition: 0.4s;
    transform: translateX(-50%);
    -webkit-transition: 0.4s;
    -webkit-transform: translateX(-50%);
    -moz-transition: 0.4s;
    -moz-transform: translateX(-50%);

    border-radius: 100%;
    background: radial-gradient(
      rgba(0, 0, 0, 0.5),
      rgba(0, 0, 0, 0),
      rgba(0, 0, 0, 0)
    );
  }

  .letter-image:hover {
    .animated-mail {
      transform: translateY(50px);
      -webkit-transform: translateY(50px);
      -moz-transform: translateY(50px);
    }

    .animated-mail .top-fold {
      transition: transform 0.4s, z-index 0.2s;
      transform: rotateX(180deg);
      -webkit-transition: transform 0.4s, z-index 0.2s;
      -webkit-transform: rotateX(180deg);
      -moz-transition: transform 0.4s, z-index 0.2s;
      -moz-transform: rotateX(180deg);
      z-index: 0;
    }

    .animated-mail .letter {
      height: 180px;
    }

    .shadow {
      width: 250px;
    }
  }
`;

export default MailPage;
