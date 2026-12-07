async function login() {
    const email = document.getElementById("email").value
    const clave = document.getElementById("clave").value

    const url = 'https://nskosgghsmwutjxqgcsl.supabase.co/auth/v1/token?grant_type=password';
    const options = {
        method: 'POST',
        headers: {
            cookie: '__cf_bm=.b3DS00wu4krWAvjP7BMpPc1XMI0ICrVGokSFnqsAO8-1794820873.9574807-1.0.1.1-xuElCiuI2VTIbJunIgRup8L7dN0cZvFbN3pShTESBSwCCLFRGuEHAImCCmaMEgT9DhcEUmXmRDaKinKQ373RKmMuNEZthIrzT6y0ieWcoaadgTEsue9cbaS.MZcKJG3Z',
            apikey: 'sb_publishable_DvZZEktb9uhjaKMoiUadAg_cO5l0IUw',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: email,
            password: clave
        })
    };

    try {
        const response = await fetch(url, options);
        const data = await response.json();
        if(response.status===200) {
            sessionStorage.setItem("token", data.access_token)
            window.location.href = "indexPersonajes.html";
            alert("Logeado")
        }
        else {
            alert("No logeado")
        }
        sessionStorage.setItem("token", data.access_token)
    }
    catch (error) {
        console.log(error);
    }
}

