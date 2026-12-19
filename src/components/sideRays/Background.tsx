import SideRays from "./SideRays";

function Background() {
  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        position: "absolute",
        left: "0",
        top: "0",
        zIndex: "-1",
        background: "#0A0A0A",
      }}>
      <SideRays
        rayColor1="#FFC46B"
        rayColor2="#96c8ff"
        origin="top-right"
        speed={2.5}
        intensity={2}
        spread={2}
        density={5}
        followMouse
        blend={0.6}
        sharpness={0.5}
        tilt={0}
        falloff={1.6}
        glow={1}
        saturation={1}
        dust={0}
        mouseInfluence={0.5}
        intro
        lightMode={false}
        opacity={1}
      />
    </div>
  );
}

export default Background;
