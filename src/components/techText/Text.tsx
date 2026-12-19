import TechText from "./TechText";

function Text() {
  return (
    <h2 className="w-full max-w-200 h-50 relative z-10 text-(--text) transition-text duration-500 ">
      <TechText
        text="Muhamed Said"
        fontWeight={500}
        fontSize={150}
        reveal="letter"
        dashLength={4}
        dashGap={2}
        specks={15}
        intro="none"
        introDuration={2}
        clickKick
        guides={false}
        fontFamily="Outfit Variable"
        letterSpacing={-0.05}
        // accentColor="white"
        reach={200}
        softness={0.7}
        lineStyle="dashed"
        strokeWidth={1.5}
        speed={1}
        bounce={0.4}
        selection
        labels
        // color="white"
        align="center"
        draggable={false}
        sweep
      />
    </h2>
  );
}

export default Text
