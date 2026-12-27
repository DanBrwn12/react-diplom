import banner from '../assets/img/banner.jpg';

export default function Banner() {
  return (
    <div className="banner">
      <img className="img-fluid" src={banner} alt="" />

      <h2 className="banner-header">К весне готовы!</h2>
    </div>
  );
}
