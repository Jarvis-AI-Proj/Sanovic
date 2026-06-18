// music.js

// TODO: Vercel'e yüklemeden önce veya yerelde çalışırken tokenını buraya yapıştır.
const DISCOGS_TOKEN = 'SENİN_DISCOGS_TOKENIN'; 
const BASE_URL = 'https://api.discogs.com';

/**
 * İsme göre sanatçı araması yapar ve ilk bulduğu sanatçının bilgilerini döner.
 * @param {string} artistName - Aranacak sanatçının adı (Örn: "Duman")
 */
async function searchArtist(artistName) {
    const url = `${BASE_URL}/database/search?q=${encodeURIComponent(artistName)}&type=artist`;
    
    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': `Discogs token=${DISCOGS_TOKEN}`,
                'User-Agent': 'UltimateMeteorStudiosMusicApp/1.0'
            }
        });

        if (!response.ok) {
            throw new Error(`Discogs API Hatası: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            // İlk sonucu döndürüyoruz (En yüksek eşleşme)
            return {
                id: data.results[0].id,
                name: data.results[0].title,
                image: data.results[0].cover_image,
                resource_url: data.results[0].resource_url
            };
        }
        
        console.log("Sanatçı bulunamadı.");
        return null;

    } catch (error) {
        console.error("Sanatçı aranırken hata oluştu:", error);
        return null;
    }
}

/**
 * Sanatçının ID'sini kullanarak albümlerini ve hit parçalarını listeler.
 * @param {number} artistId - Sanatçının Discogs üzerindeki benzersiz ID'si
 */
async function getArtistReleases(artistId) {
    const url = `${BASE_URL}/artists/${artistId}/releases?sort=year&sort_order=desc`;
    
    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': `Discogs token=${DISCOGS_TOKEN}`,
                'User-Agent': 'UltimateMeteorStudiosMusicApp/1.0'
            }
        });

        if (!response.ok) {
            throw new Error(`Discogs API Hatası: ${response.status}`);
        }

        const data = await response.json();
        return data.releases; // Albüm listesini döner

    } catch (error) {
        console.error("Albümler çekilirken hata oluştu:", error);
        return null;
    }
}

// HTML dosmanda veya ana scriptinde şu şekilde çağırıp test edebilirsin:
/*
async function testUygulamasi() {
    const sanatci = await searchArtist("Barış Manço");
    if (sanatci) {
        console.log("Bulunan Sanatçı:", sanatci.name);
        console.log("Görsel URL:", sanatci.image);
        
        console.log("Albümleri getiriliyor...");
        const albumler = await getArtistReleases(sanatci.id);
        console.log("Son Albümleri:", albumler.slice(0, 5)); // İlk 5 albümü basar
    }
}
testUygulamasi();
*/
