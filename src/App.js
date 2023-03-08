import React, { useState } from "react";
import { Container, Sprite, Stage } from "@inlet/react-pixi";

import useAnimateTick from "./useAnimateTick";
import useLineAnimationTick from "./useLineAnimationTick";

import GroundImage from "./Images/BG_Ground.png";
import SkyImage from "./Images/BG_Sky.png";
import BuringCityImage from "./Images/BurningCity.png";
import BuringCityGlowImage from "./Images/BurningCity_Glow.png";
import Billboard1Image from "./Images/Billboard_1.png";
import Billboard1LightGlowImage from "./Images/Billboard_1_LightGlow.png";
import Billboard2Image from "./Images/Billboard_2.png";
import Billboard2LightGlowImage from "./Images/Billboard_2_LightGlow.png";
import MoonImage from "./Images/Moon.png";
import BridgeBackImage from "./Images/Bridge_Back.png";
import BridgeFrontImage from "./Images/Bridge_Front.png";
import BuildingImage from "./Images/Building.png";
import Tree1Image from "./Images/Tree_1.png";
import Tree2Image from "./Images/Tree_2.png";
import RocketImage from "./Images/Rocket.png";
import NuclearwasteImage from "./Images/Nuclearwaste.png";
import NuclearwasteGlowImage from "./Images/Nuclearwaste_Glow.png";
import TrollHead2Image from "./Images/Troll_Head_2.png";
import TrollLegs2Image from "./Images/Troll_Legs_2.png";
import TrollArm2Image from "./Images/Troll_Arm_2.png";
import TrollBody2Image from "./Images/Troll_Body_2.png";
import TrollSign2Image from "./Images/Troll_Sign_2.png";
import TrollUmbrellaImage from "./Images/Umbrella.png";
import TrollPicnicImage from "./Images/Picnic.png";
import TrollArm1Image from "./Images/Troll_Arm_1.png";
import TrollBody1Image from "./Images/Troll_Body_1.png";
import TrollHead1Image from "./Images/Troll_Head_1.png";
import TrollLeg1Image from "./Images/Troll_Leg_1.png";
import TrollTireSwingImage from "./Images/Troll_TireSwing.png";
import SunImage from "./Images/Sun.png";
import WorkTroll1Image from "./Images/WorkTroll_1.png";
import WorkTroll2Image from "./Images/WorkTroll_2.png";
import WorkTroll3Image from "./Images/WorkTroll_3.png";
import WorkTroll4Image from "./Images/WorkTroll_4.png";
import WorkTroll5Image from "./Images/WorkTroll_5.png";
import WorkTroll6Image from "./Images/WorkTroll_6.png";
import WorkTroll7Image from "./Images/WorkTroll_7.png";
import TrollPeeingImage from "./Images/Troll_Peeing.png";
import TrollDivingboardImage from "./Images/Troll_Divingboard.png";
import ChimneyImage from "./Images/Chimney.png";

import styles from "./App.module.scss";

const BurningCity = () => {
  const [x, setX] = useState(1);
  const [y, setY] = useState(1);
  const [alpha, setAlpha] = useState(1);
  const trickFunc = (i) => {
    setX(1 + i * 0.05 * 0.005);
    setY(1 + i * 0.1 * 0.005);
    setAlpha(i * 0.004 + 0.5);
  };
  useAnimateTick(trickFunc);

  return (
    <>
      <Sprite
        image={BuringCityImage}
        x={483}
        y={1048}
        scale={{ x, y }}
        anchor={{ x: 1, y: 1 }}
      />
      <Sprite
        image={BuringCityGlowImage}
        x={792}
        y={1283}
        alpha={alpha}
        scale={{ x, y }}
        anchor={{ x: 1, y: 1 }}
      />
    </>
  );
};

const Rocket = () => {
  const [x, setX] = useState(1);
  const [y, setY] = useState(1);
  const trickFunc = (i) => {
    setX(1 + i * 0.02 * 0.005);
    setY(1 + i * 0.14 * 0.005);
  };
  useAnimateTick(trickFunc);

  return (
    <>
      <Sprite
        image={RocketImage}
        x={1563}
        y={920}
        scale={{ x, y }}
        anchor={{ x: 1, y: 1 }}
      />
    </>
  );
};

const Nuclearwaste = () => {
  const [alpha, setAlpha] = useState(1);
  const [scale, setScale] = useState(1);
  const trickFunc = (i) => {
    setAlpha(i * 0.004 + 0.6);
    setScale(i * 0.0005 + 1);
  };

  useAnimateTick(trickFunc, 120);
  return (
    <>
      <Sprite image={NuclearwasteImage} x={969} y={1060} />
      <Sprite
        image={NuclearwasteGlowImage}
        x={969}
        y={1000}
        alpha={alpha}
        scale={scale}
      />
    </>
  );
};

const Billboard1 = () => {
  const [alpha, setAlpha] = useState(1);
  const trickFunc = (i) => {
    setAlpha(i * 0.004 + 0.2);
  };

  useAnimateTick(trickFunc, 120);
  return (
    <>
      <Sprite image={Billboard1Image} x={10} y={255} />
      <Sprite image={Billboard1LightGlowImage} x={-10} y={205} alpha={alpha} />
    </>
  );
};

const Billboard2 = () => {
  const [alpha, setAlpha] = useState(1);
  const trickFunc = (i) => {
    setAlpha(i * 0.004 + 0.2);
  };

  useAnimateTick(trickFunc, 120);

  return (
    <>
      <Sprite image={Billboard2Image} x={1520} y={325} />
      <Sprite image={Billboard2LightGlowImage} x={1440} y={305} alpha={alpha} />
    </>
  );
};

const Moon = () => {
  const [degree, setDegree] = useState(1);
  const [scaleX, setScaleX] = useState(1);
  const [scaleY, setScaleY] = useState(1);
  const trickFunc = (i) => {
    setScaleX(i * 0.0005 + 1);
    setScaleY(i * 0.001 + 1);
    setDegree(i * 0.01 + 50);
  };

  useAnimateTick(trickFunc, 100);

  return (
    <>
      <Sprite
        image={MoonImage}
        x={1550}
        y={325}
        scale={{ x: scaleX, y: scaleY }}
        rotation={degree}
        anchor={0.5}
      />
    </>
  );
};

const Building = () => {
  const [degree, setDegree] = useState(1);
  const [scaleX, setScaleX] = useState(1);
  const [scaleY, setScaleY] = useState(1);

  const trickFunc = (i) => {
    setDegree(i * 0.05 - 10);
  };

  const trick2Func = (i) => {
    setScaleX(i * 0.0002 + 1);
    setScaleY(i * 0.0001 + 1);
  };

  useAnimateTick(trickFunc, 100);
  useAnimateTick(trick2Func, 80);

  return (
    <Container
      scale={{ x: scaleX, y: scaleY }}
      angle={degree}
      pivot={[1000, 900]}
      position={[1045, 870]}
    >
      <TrollDivingboard />
      <Chimney />
      <Sprite image={BuildingImage} x={965} y={890} anchor={{ x: 0.5, y: 1 }} />
      <TrollPeeing />
    </Container>
  );
};

const TrollMint = () => {
  const [degree, setDegree] = useState(1);
  const [bDegree, setBDegree] = useState(1);
  const [hDegree, setHDegree] = useState(1);
  const [scaleX, setScaleX] = useState(1);
  const [scaleY, setScaleY] = useState(1);
  const trickFunc = (i) => {
    setScaleX(i * 0.0002 + 1);
    setScaleY(i * 0.0004 + 1);
    setDegree(i * 0.005 + 50);
    setBDegree(i * 0.001);
    setHDegree(i * 0.002);
  };

  useAnimateTick(trickFunc, 100);

  return (
    <>
      <Sprite image={TrollLegs2Image} x={1700} y={1200} anchor={1} />
      <Sprite
        image={TrollSign2Image}
        x={1650}
        y={1070}
        anchor={1}
        rotation={degree}
      />
      <Sprite
        image={TrollBody2Image}
        x={1720}
        y={1130}
        anchor={1}
        scale={{ x: scaleX, y: scaleY }}
        rotation={bDegree}
      />
      <Sprite
        image={TrollArm2Image}
        x={1655}
        y={1025}
        anchor={0}
        rotation={hDegree}
      />
      <Sprite
        image={TrollHead2Image}
        x={1640}
        y={1035}
        anchor={{ x: 0.5, y: 1 }}
        rotation={hDegree}
      />
    </>
  );
};

const TrollUmbrella = () => {
  const [degree, setDegree] = useState(1);
  const [scaleX, setScaleX] = useState(1);
  const [scaleY, setScaleY] = useState(1);
  const [hDegree, setHDegree] = useState(1);
  const [aDegree, setADegree] = useState(1);
  const trickFunc = (i) => {
    setScaleX(i * 0.0002 + 1);
    setScaleY(i * 0.0004 + 1);
    setDegree(i * 0.0025 + 50.15);
  };

  const trick2Func = (i) => {
    setHDegree(i * 0.002);
    setADegree(i * 0.006 + 49.8);
  };

  useAnimateTick(trickFunc, 100);
  useAnimateTick(trick2Func, 120);

  return (
    <>
      <Sprite image={TrollPicnicImage} x={828} y={1280} anchor={1} />
      <Sprite
        image={TrollArm1Image}
        x={730}
        y={1180}
        anchor={{ x: 0, y: 1 }}
        rotation={aDegree}
      />
      <Sprite
        image={TrollBody1Image}
        x={860}
        y={1220}
        anchor={1}
        scale={{ x: scaleX, y: scaleY }}
      />
      <Sprite image={TrollLeg1Image} x={845} y={1225} anchor={1} />
      <Sprite
        image={TrollHead1Image}
        x={705}
        y={1175}
        anchor={{ x: 0.5, y: 1 }}
        rotation={hDegree}
      />
      <Sprite
        image={TrollUmbrellaImage}
        x={680}
        y={1230}
        anchor={{ x: 0.7, y: 1 }}
        rotation={degree}
      />
    </>
  );
};

const TrollTireSwing = () => {
  const [degree, setDegree] = useState(1);

  const trickFunc = (i) => {
    setDegree(i * 0.025 - 0.8);
  };

  useAnimateTick(trickFunc, 70);

  return (
    <>
      <Sprite
        image={TrollTireSwingImage}
        x={1270}
        y={796}
        anchor={{ x: 0.25, y: 0 }}
        rotation={degree}
      />
    </>
  );
};

const TrollPeeing = () => {
  const [degree, setDegree] = useState(1);

  const trickFunc = (i) => {
    setDegree(i * 0.0025);
  };

  useAnimateTick(trickFunc, 70);

  return (
    <Sprite
      image={TrollPeeingImage}
      x={690}
      y={655}
      anchor={{ x: 0.6, y: 0.1 }}
      rotation={degree}
    />
  );
};

const Chimney = () => {
  const [degree, setDegree] = useState(1);
  const [scaleX, setScaleX] = useState(1);
  const [scaleY, setScaleY] = useState(1);

  const trick2Func = (i) => {
    setScaleX(i * 0.0002 + 1);
    setScaleY(i * 0.003 + 1);
  };

  const trickFunc = (i) => {
    setDegree(i * 0.0025);
  };

  useAnimateTick(trickFunc, 70);
  useAnimateTick(trick2Func, 100);

  return (
    <Sprite
      image={ChimneyImage}
      x={668}
      y={405}
      scale={{ x: scaleX, y: scaleY }}
      anchor={{ x: 0.6, y: 1 }}
      rotation={degree}
    />
  );
};

const TrollDivingboard = () => {
  const [degree, setDegree] = useState(1);

  const trickFunc = (i) => {
    setDegree(i * 0.003 - 0.3);
  };

  useAnimateTick(trickFunc, 120);

  return (
    <Sprite
      image={TrollDivingboardImage}
      x={1250}
      y={520}
      anchor={{ x: 0, y: 1 }}
      rotation={degree}
    />
  );
};

const Sun = () => {
  const [degree, setDegree] = useState(1);
  const [x, setX] = useState(700);
  const [y, setY] = useState(620);

  const trickFunc = (i) => {
    setDegree(i * 0.008 - 0.5);
  };

  const trick2Func = (i) => {
    setX(x - (30 - Math.floor(i)) * 0.03);
    setY(y + (30 - Math.floor(i)) * 0.005);
  };

  useAnimateTick(trickFunc, 100);
  useAnimateTick(trick2Func, 60);

  return (
    <>
      <Sprite image={SunImage} x={x} y={y} rotation={degree} anchor={0.5} />
    </>
  );
};

const WorkTroll = ({
  image,
  fx,
  fy,
  lx,
  ly,
  sx,
  sy,
  start = 0,
  end = 0,
  limit = 100,
}) => {
  const [degree, setDegree] = useState(start);
  const [x, setX] = useState(fx);
  const [y, setY] = useState(fy);
  const [scaleX, setScaleX] = useState(1);
  const [scaleY, setScaleY] = useState(1);
  const trickFunc = (i) => {
    setDegree(((end - start) * i) / limit + start);
  };
  const trickLineFunc = (i) => {
    setX(fx + ((lx - fx) * i) / limit);
    setY(fy + ((ly - fy) * i) / limit);
    setScaleX(1 + ((sx - 1) * i) / limit);
    setScaleY(1 + ((sy - 1) * i) / limit);
  };

  useLineAnimationTick(trickLineFunc, limit);
  useLineAnimationTick(trickFunc, limit);

  return (
    <Sprite
      image={image}
      anchor={0.5}
      x={x}
      y={y}
      angle={degree}
      scale={{ x: scaleX, y: scaleY }}
    />
  );
};

const WorkTrolls = () => {
  return (
    <>
      <WorkTroll
        image={WorkTroll7Image}
        fx={280}
        fy={1030}
        lx={320}
        ly={1030}
        sx={33 / 25}
        sy={24 / 17}
        start={0}
        end={30}
      />
      <WorkTroll
        image={WorkTroll6Image}
        fx={320}
        fy={1030}
        lx={360}
        ly={1040}
        sx={50 / 33}
        sy={39 / 24}
        start={30}
        end={60}
      />
      <WorkTroll
        image={WorkTroll5Image}
        fx={360}
        fy={1040}
        lx={420}
        ly={1050}
        sx={80 / 50}
        sy={70 / 39}
        start={60}
        end={40}
      />
      <WorkTroll
        image={WorkTroll4Image}
        fx={420}
        fy={1050}
        lx={520}
        ly={1020}
        sx={94 / 80}
        sy={82 / 70}
        start={50}
        end={-50}
      />
      <WorkTroll
        image={WorkTroll3Image}
        fx={520}
        fy={1020}
        lx={640}
        ly={980}
        sx={93 / 94}
        sy={84 / 82}
        start={-50}
        end={0}
      />
      <WorkTroll
        image={WorkTroll2Image}
        fx={640}
        fy={980}
        lx={760}
        ly={920}
        sx={96 / 93}
        sy={87 / 84}
        start={0}
        end={70}
      />
      <WorkTroll
        image={WorkTroll1Image}
        fx={760}
        fy={920}
        lx={930}
        ly={800}
        sx={1}
        sy={1}
        start={70}
        end={-70}
      />
    </>
  );
};

const App = () => {
  return (
    <div className={styles.container}>
      <Stage
        width={1920}
        height={1300}
        options={{ backgroundAlpha: 0, antialias: true }}
      >
        <Sprite image={SkyImage} width={1920} height={1300}>
          <Sprite image={GroundImage} y={851} />
          <BurningCity />
          <Moon />
          <Sun />
          <Billboard1 />
          <Billboard2 />
          <Sprite image={Tree1Image} x={650} y={650} />
          <Sprite image={Tree2Image} x={1150} y={670} />
          <Sprite image={BridgeBackImage} x={400} y={751} />
          <WorkTrolls />
          <Building />
          <Sprite image={BridgeFrontImage} x={340} y={775} />
          <Rocket />
          <Nuclearwaste />
          <TrollMint />
          <TrollUmbrella />
          <TrollTireSwing />
        </Sprite>
      </Stage>
    </div>
  );
};

export default App;
