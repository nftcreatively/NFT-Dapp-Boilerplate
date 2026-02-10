// Bu sayfa artık middleware tarafından yönlendirildiği için boş kalabilir
// veya basit bir yükleniyor ekranı gösterebilir.
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-2xl font-bold">Vize Takip Sistemi</h1>
      <p className="mt-2">Yönlendiriliyor...</p>
    </main>
  );
}
