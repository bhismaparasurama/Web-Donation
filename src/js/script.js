
//  NAVBAR TOGGLE
function toggleMenu() {
    const menu = document.getElementById("nav-menu");
    menu.classList.toggle("show");
}



// SWITCH PAGE DETAIL DONASI
$(document).ready(function () {
    $(function () {
        $('#btnKisah').click(function () {
            $('#sectionKisah').show();
            $('#sectionDana').hide();
            $('#btnKisah').addClass('active');
            $('#btnDana').removeClass('active');
        });

        $('#btnDana').click(function () {
            $('#sectionKisah').hide();
            $('#sectionDana').show();
            $('#btnKisah').removeClass('active');
            $('#btnDana').addClass('active');
        });
    });
})


// SWITCH PAGE DETAIL GALANG DANA
$(document).ready(function () {
    $(function () {
        $('#btnDiajukan').click(function () {
            $('#diajukan').show();
            $('#proses').hide();
            $('#verifikasi').hide();
            $('#btnDiajukan').addClass('active');
            $('#btnProses').removeClass('active');
            $('#btnVerifikasi').removeClass('active');
        });

        $('#btnProses').click(function () {
            $('#proses').show();
            $('#diajukan').hide();
            $('#verifikasi').hide();
            $('#btnProses').addClass('active');
            $('#btnDiajukan').removeClass('active');
            $('#btnVerifikasi').removeClass('active');
        });

        $('#btnVerifikasi').click(function () {
            $('#verifikasi').show();
            $('#diajukan').hide();
            $('#proses').hide();
            $('#btnVerifikasi').addClass('active');
            $('#btnDiajukan').removeClass('active');
            $('#btnProses').removeClass('active');
        });

        $('#btnBatal').click(function () {
            $('#kosong').show();
            $('#verifikasi').hide();
            $('#diajukan').hide();
            $('#proses').hide();
            $('#btnBatal').hide();
        });

        
    });
})

// SWITCH PAGE LOGIN
$(document).ready(function () {
    $(function () {
        $('#btnDaftar').click(function () {
            $('#daftar').show();
            $('#masuk').hide();
        })
        $('#btnMasuk').click(function () {
            $('#masuk').show();
            $('#daftar').hide();
        })
    })
})

// SWITCH MANY DONATUR
$(document).ready(function() {
    $(function () {
        $('#lihatBanyak').click(function () {
            $('#donaturMany').show();
            $('#lihatDikit').show();
            $('#lihatBanyak').hide();
        })
        $('#lihatDikit').click(function () {
            $('#donaturMany').hide();
            $('#lihatDikit').hide();
            $('#lihatBanyak').show();
        })
    })
})


// POPUP CONTENT PAYMENT
$(document).ready(function() {
    $(function () {
        $('#openPopup').click(function () {
            $('#popupContent').fadeIn()
        });

        $('#closePopup').click(function () {
            $('#popupContent').fadeOut()
        });
    })
})


$(document).ready(function() {
    // LOGIN FORM
    $('.loginForm').on('submit', function(e) {
        e.preventDefault();
        let username = $('#username').val();
        let password = $('#password').val();
    
        sessionStorage.setItem('form', 'login');
        sessionStorage.setItem('username', username);
        sessionStorage.setItem('password', password);
    
        window.location.href = 'index.html';
    });

    // SIGNUP FORM
    $('.signupForm').on('submit', function(e) {
        e.preventDefault();
        let usernameDaftar = $('#username-daftar').val();
        let passwordDaftar = $('#password-daftar').val();
        let emailDaftar = $('#email-daftar').val();
        let teleponDaftar = $('#telepon-daftar').val();
    
        sessionStorage.setItem('form', 'signup');
        sessionStorage.setItem('username-daftar', usernameDaftar);
        sessionStorage.setItem('password-daftar', passwordDaftar);
        sessionStorage.setItem('email-daftar', emailDaftar);
        sessionStorage.setItem('telepon-daftar', teleponDaftar);
    
        window.location.href = 'index.html';
    });

    // DI INDEX.HTML
    let form = sessionStorage.getItem('form');
    let username = sessionStorage.getItem('username');
    let usernameDaftar = sessionStorage.getItem('username-daftar');

    if (form === 'login' && username) {
        $('#popupteksLogin').text(`${username}`);
        $('#popupLogin').fadeIn();
        setTimeout(() => {
            $('#popupLogin').fadeOut();
            sessionStorage.clear();
        }, 5000);
    } else if (form === 'signup' && usernameDaftar) {
        $('#popupteksSignup').text(`${usernameDaftar}`);
        $('#popupSignup').fadeIn();
        setTimeout(() => {
            $('#popupSignup').fadeOut();
            sessionStorage.clear();
        }, 5000);
    }
});


$(document).ready(function() {
    let selectedNominal = 0;
    let activeButton = null;
  
    // Ketika tombol nominal diklik
    $(".nominal-btn").click(function() {
      const clickedValue = parseInt($(this).data("nominal"));
  
      // Jika tombol yang sama diklik lagi, toggle off
      if (activeButton && $(this).is(activeButton)) {
        $(this).removeClass("active");
        activeButton = null;
        selectedNominal = 0;
      } else {
        // Set tombol ini jadi aktif, yang lain nonaktif
        $(".nominal-btn").removeClass("active");
        $(this).addClass("active");
        activeButton = $(this);
        selectedNominal = clickedValue;
      }
  
      // Kosongkan input manual
      $("#customNominal").val("");
  
      updateTotal();
    });
  
    // Ketika user mengetik di input manual
    $("#customNominal").on("input", function() {
      // Nonaktifkan semua tombol
      $(".nominal-btn").removeClass("active");
      activeButton = null;
  
      // Ambil nilai dari input
      selectedNominal = parseInt($(this).val()) || 0;
  
      updateTotal();
    });
  
    function updateTotal() {
      $("#totalDisplay").text("Rp" + selectedNominal.toLocaleString('id-ID'));
    }
});



$(document).ready(function() {
    let selectedMetode = null;
  
    $(".metode-img").click(function() {
      const metodeName = $(this).data("metode");
      const metodeImg = $(this).attr("src");
  
      if (selectedMetode === metodeName) {
        $(this).removeClass("active");
        selectedMetode = null;
        $("#selectedMetode").html(""); // kosongkan tampilan
      } else {
        $(".metode-img").removeClass("active");
        $(this).addClass("active");
        selectedMetode = metodeName;
  
        // tampilkan gambar + nama metode
        $("#selectedMetode").html(`
          <img src="${metodeImg}" alt="${metodeName}" style="height: 30px;">
        `);
      }
    });
});


// === TAMPILKAN POPUP DONASI ===
$(document).ready(function() {
    $("#donateBtn").click(function() {
        const nama = $("#nama").val().trim();
        const metodeImgSrc = $(".metode-img.active").attr("src");
        const email = $("#email").val();
        const telepon = $("#telepon").val();
        const totalStr = $("#totalDisplay").text().replace(/[^\d]/g, "");
        const total = parseInt(totalStr);
    
        // Fungsi buat tampilkan alert error simpel
        function alertNominal() {
          $("#alertNominal").show();
        
          setTimeout(() => {
            $("#alertNominal").hide();
          }, 3000);
        };

        function alertMetode() {
          $("#alertMetode").fadeIn();
        
          setTimeout(() => {
            $("#alertMetode").fadeOut();
          }, 3000);
        };

        function alertNama() {
          $("#alertNama").fadeIn();
        
          setTimeout(() => {
            $("#alertNama").fadeOut();
          }, 3000);
        };

        function alertEmail() {
          $("#alertEmail").fadeIn();
        
          setTimeout(() => {
            $("#alertEmail").fadeOut();
          }, 3000);
        };
        
        function alertTelepon() {
          $("#alertTelepon").fadeIn();
        
          setTimeout(() => {
            $("#alertTelepon").fadeOut();
          }, 3000);
        }

        if (isNaN(total) || total === 0) return alertNominal();
        if (!metodeImgSrc) return alertMetode();
        if (!nama) return alertNama();
        if (!email) return alertEmail();
        if (!telepon) return alertTelepon();

        function formatRupiah(angka) {
            return 'Rp ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        }
    
        // === Tampilkan Data ke Popup ===
        $("#popupTotal").text(formatRupiah(total));
        $("#popupNama").text(nama || "Anonim");
    
        if (metodeImgSrc) {
          $("#popupMetodeImg").attr("src", metodeImgSrc).show();
        } else {
          $("#popupMetodeImg").hide();
        }
    
        // Tampilkan popup
        $("#popupDonasi").fadeIn();
    });
})

function tutupPopup() {
    $("#popupDonasi").fadeOut();
}




// FILTER KATEGORI
$(document).ready(function () {
    $('#filterKategori').on('change', function () {
        var selected = $(this).val();

        if (selected === 'semua') {
            $('.card').show();
        } else {
            $('.card').each(function () {
                if ($(this).data('kategori') === selected) {
                    $(this).show();
                } else {
                    $(this).hide();
                }
            })
        }
    })
})

$(document).ready(function() {
    $(function () {
        $('#pageNext').click(function() {
            $('#page2').show();
            $('#page1').hide();
            $('#pageNext').hide();
            $('#pagePrevious').show();
        });
        $('#pagePrevious').click(function() {
            $('#page1').show();
            $('#page2').hide();
            $('#pagePrevious').hide();
            $('#pageNext').show();
        });
    })
})


// PENGATURAN
$(document).ready(function() {
    $(function () {
        $('#sidePengguna').click(function() {
            $('.side-nav').removeClass('active');
            $('#sidePengguna').addClass('active');
            $("#informasiPengguna").show();
            $("#informasiDonasi").hide();
            $("#informasiGalangDana").hide();
            // $("#informasiLainnya").hide();
        })
        $('#sideDonasi').click(function() {
            $('.side-nav').removeClass('active');
            $('#sideDonasi').addClass('active');
            $("#informasiPengguna").hide();
            $("#informasiDonasi").show();
            $("#informasiGalangDana").hide();
            // $("#informasiLainnya").hide();
        })
        $('#sideGalangDana').click(function() {
            $('.side-nav').removeClass('active');
            $('#sideGalangDana').addClass('active');
            $("#informasiPengguna").hide();
            $("#informasiDonasi").hide();
            $("#informasiGalangDana").show();
            // $("#informasiLainnya").hide();
        })
    })
})

$(document).ready(function () {
    $(function () {
        $("#openSide").click(function() {
            $("aside").addClass("sideactive");
            $("#closeSide").addClass("opacity");
        })

        $("#closeSide").click(function() {
            $("aside").removeClass("sideactive");
            $("#closeSide").removeClass("opacity");
        })
    })
})


// SLIDESHOW AUTOPLAY
new Carousel(document.getElementById("myCarousel"), {
    Autoplay : {
      timeout : 2000
    }
  }, {
    Autoplay
});