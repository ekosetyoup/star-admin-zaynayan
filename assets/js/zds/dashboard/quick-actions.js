(function () {
  "use strict";

  const quickActions = [
    {
      group: "Legalitas",
      items: [
        {
          name: "DITJEN AHU",
          url: "https://ahu.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "AHU LAMA",
          url: "https://ptp.ahu.go.id/beranda",
          icon: "mdi-open-in-new",
        },
        {
          name: "AHU BARU",
          url: "https://elayanan.ahu.go.id/login",
          icon: "mdi-open-in-new",
        },
        {
          name: "OSS RBA",
          url: "https://ui-login.oss.go.id/login",
          icon: "mdi-open-in-new",
        },
        {
          name: "CORETAX",
          url: "https://coretaxdjp.pajak.go.id/identityproviderportal/Account/Login",
          icon: "mdi-open-in-new",
        },
        {
          name: "SIPP BPJS",
          url: "https://sipp.bpjsketenagakerjaan.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "IURAN BPJS",
          url: "https://www.bpjsketenagakerjaan.go.id/kanal-pembayaran.html",
          icon: "mdi-open-in-new",
        },
        {
          name: "DJKI",
          url: "https://merek.dgip.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "E-HAKCIPTA",
          url: "https://e-hakcipta.dgip.go.id/auth/login",
          icon: "mdi-open-in-new",
        },
        {
          name: "PSE KOMDIGI",
          url: "https://pse.komdigi.go.id/login",
          icon: "mdi-open-in-new",
        },
        {
          name: "PRIVY",
          url: "https://oauth2.privypass.id/login?response_type=code&client_id=aZBguRdDeyGeCyWWa2VjagjVImejopIySR4JqG2S_Ew&redirect_uri=https://super-app.privy.id/auth/callback&scope=write+read+public+application:manage&state={%22redirect%22:%22/document/list/todo%253F_gl=1*1vz854u*_gcl_au*MTE0ODgzOTY5MC4xNzU0NjIxNDE0%22,%22profile%22:%22oauth%22}&register=true",
          icon: "mdi-open-in-new",
        },
        {
          name: "PERURI",
          url: "https://peruri.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "DIGISIGN",
          url: "https://digisign.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "JDIH BPK",
          url: "https://peraturan.bpk.go.id/",
          icon: "mdi-open-in-new",
        },
      ],
    },
    {
      group: "Infrastruktur",
      items: [
        {
          name: "CLOUDFLARE",
          url: "https://dash.cloudflare.com/login",
          icon: "mdi-open-in-new",
        },
        {
          name: "ORACLE",
          url: "https://www.oracle.com/asean/cloud/sign-in.html",
          icon: "mdi-open-in-new",
        },
        {
          name: "GITHUB",
          url: "https://github.com/ekosetyoup",
          icon: "mdi-open-in-new",
        },
        {
          name: "ZOHO MAIL",
          url: "https://accounts.zoho.com/signin?service_language=in&servicename=VirtualOffice&signupurl=https://www.zoho.com/mail/signup.html&serviceurl=https://mail.zoho.com",
          icon: "mdi-open-in-new",
        },
        {
          name: "HETRIXTOOLS",
          url: "https://hetrixtools.com/login/",
          icon: "mdi-open-in-new",
        },
        {
          name: "LANDING",
          url: "https://www.blogger.com/u/1/blog/themes/6670901678197433025",
          icon: "mdi-open-in-new",
        },
        {
          name: "ADMIN",
          url: "https://www.blogger.com/u/1/blog/themes/8434412593668205218",
          icon: "mdi-open-in-new",
        },
        {
          name: "FIREBASE",
          url: "https://console.firebase.google.com/u/1/",
          icon: "mdi-open-in-new",
        },
      ],
    },
    {
      group: "Operasional",
      items: [
        {
          name: "AHU PTP",
          url: "https://ahu.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "OSS RBA",
          url: "https://oss.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
      ],
    },
    {
      group: "Payment",
      items: [
        {
          name: "AHU PTP",
          url: "https://ahu.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "OSS RBA",
          url: "https://oss.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
      ],
    },
    {
      group: "Supplier",
      items: [
        {
          name: "AHU PTP",
          url: "https://ahu.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "OSS RBA",
          url: "https://oss.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
      ],
    },
    {
      group: "Distribusi",
      items: [
        {
          name: "AHU PTP",
          url: "https://ahu.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "OSS RBA",
          url: "https://oss.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
      ],
    },
    {
      group: "Support",
      items: [
        {
          name: "AHU PTP",
          url: "https://ahu.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "OSS RBA",
          url: "https://oss.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
      ],
    },
    {
      group: "Notifikasi",
      items: [
        {
          name: "AHU PTP",
          url: "https://ahu.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "OSS RBA",
          url: "https://oss.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
      ],
    },
    {
      group: "Pesan",
      items: [
        {
          name: "AHU PTP",
          url: "https://ahu.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "OSS RBA",
          url: "https://oss.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
      ],
    },
    {
      group: "Pengaturan",
      items: [
        {
          name: "AHU PTP",
          url: "https://ahu.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "OSS RBA",
          url: "https://oss.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
      ],
    },
    {
      group: "Akun",
      items: [
        {
          name: "AHU PTP",
          url: "https://ahu.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "OSS RBA",
          url: "https://oss.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
        {
          name: "Coretax",
          url: "https://coretaxdjp.pajak.go.id/",
          icon: "mdi-open-in-new",
        },
      ],
    },
  ];

  function renderQuickActions() {
    const container = document.getElementById("zds-quick-actions-container");

    if (!container) return;

    const fragment = document.createDocumentFragment();

    quickActions.forEach(function (group) {
      if (!group.items || !group.items.length) return;

      const cardColumn = document.createElement("div");
      cardColumn.className = "col-12 col-lg-6 grid-margin stretch-card";

      const card = document.createElement("div");
      card.className = "card card-rounded zds-qa-card";

      const cardBody = document.createElement("div");
      cardBody.className = "card-body";

      const heading = document.createElement("h4");
      heading.className = "card-title card-title-dash";
      heading.textContent = group.group;

      const grid = document.createElement("div");
      grid.className = "zds-qa-grid";

      group.items.forEach(function (item) {
        let destination;

        try {
          destination = new URL(item.url);
        } catch (error) {
          return;
        }

        if (
          destination.protocol !== "https:" &&
          destination.protocol !== "http:"
        ) {
          return;
        }

        const link = document.createElement("a");
        link.className = "zds-qa-item";
        link.href = destination.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", "Buka " + item.name);

        const iconWrapper = document.createElement("span");
        iconWrapper.className = "zds-qa-icon";

        const icon = document.createElement("i");
        icon.className = "mdi " + item.icon;
        icon.setAttribute("aria-hidden", "true");

        iconWrapper.appendChild(icon);

        const name = document.createElement("span");
        name.className = "zds-qa-name";
        name.textContent = item.name;

        link.appendChild(iconWrapper);
        link.appendChild(name);

        grid.appendChild(link);
      });

      if (!grid.children.length) return;

      cardBody.appendChild(heading);
      cardBody.appendChild(grid);

      card.appendChild(cardBody);
      cardColumn.appendChild(card);

      fragment.appendChild(cardColumn);
    });

    container.replaceChildren(fragment);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderQuickActions, {
      once: true,
    });
  } else {
    renderQuickActions();
  }
})();
