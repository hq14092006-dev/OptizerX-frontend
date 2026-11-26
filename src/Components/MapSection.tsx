import { WorldMap } from "@/Components/ui/map";

export const MapSection = () => {
  return (
    <section className="py-28 md:py-40 w-full overflow-hidden" style={{ backgroundColor: "#0B0C0A" }}>
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 text-center mb-16">
        <span
          style={{ fontFamily: 'Poppins, sans-serif' }}
          className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#198F6D] mb-3"
        >
          WORLDWIDE REACH
        </span>
        <h2
          style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
          className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] uppercase leading-none text-[#FFFFFF]"
        >
          GLOBAL <span className="text-[#198F6D]">NETWORK</span>
        </h2>
        <p
          style={{ fontFamily: 'Poppins, sans-serif' }}
          className="text-sm md:text-base text-white/60 max-w-2xl mx-auto mt-5 leading-relaxed"
        >
          We deliver all our services across every corner of the world — from North America and Europe to the Middle East, Asia-Pacific, and beyond. No matter where you are, OptizerX is built to serve you.
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-8">
        <WorldMap
          dots={[
            {
              start: { lat: 37.0902, lng: -95.7129, label: "USA" },
              end: { lat: 51.5074, lng: -0.1278, label: "UK" },
            },
            {
              start: { lat: 37.0902, lng: -95.7129, label: "USA" },
              end: { lat: 56.1304, lng: -106.3468, label: "Canada" },
            },
            {
              start: { lat: 37.0902, lng: -95.7129, label: "USA" },
              end: { lat: -25.2744, lng: 133.7751, label: "Australia" },
            },
            {
              start: { lat: 51.5074, lng: -0.1278, label: "UK" },
              end: { lat: 51.1657, lng: 10.4515, label: "Germany" },
            },
            {
              start: { lat: 51.5074, lng: -0.1278, label: "UK" },
              end: { lat: 46.2276, lng: 2.2137, label: "France" },
            },
            {
              start: { lat: 46.2276, lng: 2.2137, label: "France" },
              end: { lat: 40.4637, lng: -3.7492, label: "Spain" },
            },
            {
              start: { lat: 51.5074, lng: -0.1278, label: "UK" },
              end: { lat: 40.4637, lng: -3.7492, label: "Spain" },
            },
            {
              start: { lat: 46.2276, lng: 2.2137, label: "France" },
              end: { lat: 52.1326, lng: 5.2913, label: "Netherlands" },
            },
            {
              start: { lat: 46.2276, lng: 2.2137, label: "France" },
              end: { lat: 51.1657, lng: 10.4515, label: "Germany" },
            },
            {
              start: { lat: 51.1657, lng: 10.4515, label: "Germany" },
              end: { lat: 52.1326, lng: 5.2913, label: "Netherlands" },
            },
            {
              start: { lat: 37.0902, lng: -95.7129, label: "USA" },
              end: { lat: 23.4241, lng: 53.8478, label: "UAE" },
            },
            {
              start: { lat: 51.5074, lng: -0.1278, label: "UK" },
              end: { lat: 24.7136, lng: 46.6753, label: "Saudi Arabia" },
            },
            {
              start: { lat: 24.7136, lng: 46.6753, label: "Saudi Arabia" },
              end: { lat: 23.4241, lng: 53.8478, label: "UAE" },
            },
            {
              start: { lat: -25.2744, lng: 133.7751, label: "Australia" },
              end: { lat: 1.3521, lng: 103.8198, label: "Singapore" },
            },
            {
              start: { lat: 23.4241, lng: 53.8478, label: "UAE" },
              end: { lat: 1.3521, lng: 103.8198, label: "Singapore" },
            },
            {
              start: { lat: 37.0902, lng: -95.7129, label: "USA" },
              end: { lat: -14.235, lng: -51.9253, label: "Brazil" },
            },
            {
              start: { lat: -14.235, lng: -51.9253, label: "Brazil" },
              end: { lat: -38.4161, lng: -63.6167, label: "Argentina" },
            },
            {
              start: { lat: 37.0902, lng: -95.7129, label: "USA" },
              end: { lat: -38.4161, lng: -63.6167, label: "Argentina" },
            },
            {
              start: { lat: -25.2744, lng: 133.7751, label: "Australia" },
              end: { lat: -40.9006, lng: 174.886, label: "New Zealand" },
            },
            {
              start: { lat: 51.5074, lng: -0.1278, label: "UK" },
              end: { lat: 61.9241, lng: 25.7482, label: "Finland" },
            },
            {
              start: { lat: 51.1657, lng: 10.4515, label: "Germany" },
              end: { lat: 61.9241, lng: 25.7482, label: "Finland" },
            },
            {
              start: { lat: 51.5074, lng: -0.1278, label: "UK" },
              end: { lat: 30.3753, lng: 69.3451, label: "Pakistan" },
            },
          ]}
        />
      </div>
    </section>
  );
};

export default MapSection;
