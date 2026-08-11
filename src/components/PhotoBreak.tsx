export default function PhotoBreak() {
  return (
    <section className="relative h-[60vh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1600)' }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.25)' }} />
    </section>
  );
}
