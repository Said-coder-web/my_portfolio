import Text from "../components/techText/Text";
import myPhoto from "../assets/my-photo-whithout-background.webp";
import Social from "../components/Social";

function HomePage() {
  return (
    <section className='home-page relative before:content-[""] before:absolute before:inset-0 before:w-full before:h-full before:transition-background before:duration-500 before:bg-linear-to-t before:from-(--bg-900) before:from-10% before:to-transparent before:to-40% before:z-2'>
      <img
        src={myPhoto}
        alt="photo"
        className="absolute bottom-0 left-[50%] translate-x-[-50%] z-1 w-fit h-full max-h-175"
      />

      <div className="info pb-10 h-full flex flex-col justify-end items-center">
        <Text />

        <Social />
      </div>
    </section>
  );
}

export default HomePage;
