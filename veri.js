// Bahçesaray arşivi: sayı, dönem, okuma bağlantısı (istanbulkirim.org)
const ARSIV = [
[
"79",
"2018 – Ocak-Mart 2019",
"https://drive.google.com/file/d/1-s4x59Y_ACug_K76c0uf4LhM0XRvC7me/view?usp=sharing"
],
[
"78",
"Haziran – Ekim 2017",
"https://drive.google.com/file/d/1Gzh2Nu9yA82tuD0Z9Hw6fXOhF71_U3Dv/view?usp=sharing"
],
[
"77",
"Ocak – Mayıs 2017",
"https://drive.google.com/file/d/0B3D9KPQAm1jZc0dvaE1RR1JUeVE/view?usp=sharing"
],
[
"76",
"Mayıs – Aralık 2016",
"https://drive.google.com/file/d/0B3D9KPQAm1jZZzNGMTZ6NnhXcFk/view?usp=sharing"
],
[
"75",
"Aralık 2015 – Nisan 2016",
"https://drive.google.com/file/d/0B3D9KPQAm1jZaDE4Rjd5RkRfOTg/view?usp=sharing"
],
[
"74",
"Mayıs – Kasım 2015",
"https://drive.google.com/file/d/0B3D9KPQAm1jZdHZzdjE1WjhCWW8/view?usp=sharing"
],
[
"73",
"Ocak – Nisan 2015",
"https://drive.google.com/file/d/0B3D9KPQAm1jZSENLT2l0NVdLNm8/view?usp=sharing"
],
[
"72",
"Ocak – Aralık 2014",
null
],
[
"71",
"Ocak – Aralık 2013",
"https://drive.google.com/file/d/0B3D9KPQAm1jZOFZQSHVUaUNfckk/view?usp=sharing"
],
[
"70",
"Nisan – Aralık 2012",
"https://drive.google.com/file/d/0B3D9KPQAm1jZcW0zNlVHdXVBVWs/view?usp=sharing"
],
[
"69",
"Ocak – Mart 2012",
"https://drive.google.com/file/d/0B3D9KPQAm1jZNi1VcTlrZDM4bWs/view?usp=sharing"
],
[
"68",
"Eylül – Aralık 2011",
null
],
[
"67",
"Mayıs – Ağustos 2011",
null
],
[
"66",
"Ocak – Nisan 2011",
null
],
[
"65",
"Ekim – Aralık 2010",
null
],
[
"63-64",
"Mayıs – Eylül 2010",
"https://drive.google.com/file/d/0B3D9KPQAm1jZb2xncTd4LWJiZjQ/view?usp=sharing"
],
[
"61-62",
"Ocak – Nisan 2010",
"https://drive.google.com/file/d/0B3D9KPQAm1jZeDY0cmxxNUVqUzA/view?usp=sharing"
],
[
"59-60",
"Eylül – Aralık 2009",
"https://drive.google.com/file/d/0B3D9KPQAm1jZR051MlV1UmdiamM/view?usp=sharing"
],
[
"57-58",
"Mayıs – Ağustos 2009",
"https://drive.google.com/file/d/0B3D9KPQAm1jZWXI2b0VGRUxKOXM/view?usp=sharing"
],
[
"55-56",
"Ocak – Nisan 2009",
"https://drive.google.com/file/d/0B3D9KPQAm1jZNVZqUTFUSUZDYTA/view?usp=sharing"
],
[
"54",
"Kasım – Aralık 2008",
"https://drive.google.com/file/d/0B3D9KPQAm1jZeDZFMjRMRW5UR2M/view?usp=sharing"
],
[
"53",
"Eylül – Ekim 2008",
"https://drive.google.com/file/d/0B3D9KPQAm1jZcnR5emdvWmk0aDA/view?usp=sharing"
],
[
"52",
"Temmuz – Ağustos 2008",
"https://drive.google.com/file/d/0B3D9KPQAm1jZR3ZhdV81dFp5QjA/view?usp=sharing"
],
[
"50-51",
"Mart – Haziran 2008",
"https://drive.google.com/file/d/0B3D9KPQAm1jZaktORmh1bGxVams/view?usp=sharing"
],
[
"49",
"Ocak – Şubat 2008",
"https://drive.google.com/file/d/0B3D9KPQAm1jZaWpCd2R3cEhIcWs/view?usp=sharing"
],
[
"47-48",
"Eylül – Aralık 2007",
"https://drive.google.com/file/d/0B3D9KPQAm1jZYl9kLUp3NFd4RGs/view?usp=sharing"
],
[
"45-46",
"Mayıs – Ağustos 2007",
"https://drive.google.com/file/d/0B3D9KPQAm1jZcWY5ZExlOFhGVVk/view?usp=sharing"
],
[
"43-44",
"Ocak – Nisan 2007",
"https://drive.google.com/file/d/0B3D9KPQAm1jZUFNNR2JqeVktUWs/view?usp=sharing"
],
[
"42",
"Kasım – Aralık 2006",
"https://drive.google.com/file/d/0B3D9KPQAm1jZTUFpdThDcjIxcFE/view?usp=sharing"
],
[
"40-41",
"Temmuz – Ekim 2006",
"https://drive.google.com/file/d/0B3D9KPQAm1jZUERkWlNINmJBeDg/view?usp=sharing"
],
[
"39",
"Mayıs – Haziran 2006",
"https://drive.google.com/file/d/0B3D9KPQAm1jZUlA2VDdQRGpNMUk/view?usp=sharing"
],
[
"38",
"Mart – Nisan 2006",
"https://drive.google.com/file/d/0B3D9KPQAm1jZTzNiMVYwbkR4TGM/view?usp=sharing"
],
[
"37",
"Ocak – Şubat 2006",
"https://drive.google.com/file/d/0B3D9KPQAm1jZUXR0UndhMEtDR0U/view?usp=sharing"
],
[
"36",
"Kasım – Aralık 2005",
"https://drive.google.com/file/d/0B3D9KPQAm1jZWTNRR2xuOEVyZkk/view?usp=sharing"
],
[
"35",
"Eylül – Ekim 2005",
"https://drive.google.com/file/d/0B3D9KPQAm1jZTVpndGQ4MHA4X2c/view?usp=sharing"
],
[
"34",
"Temmuz – Ağustos 2005",
"https://drive.google.com/file/d/0B3D9KPQAm1jZVmxEdHhBWkhZRDA/view?usp=sharing"
],
[
"33",
"Mayıs – Haziran 2005",
null
],
[
"32",
"Mart – Nisan 2005",
null
],
[
"31",
"Ocak – Şubat 2005",
null
],
[
"30",
"Kasım – Aralık 2004",
"https://drive.google.com/file/d/0B3D9KPQAm1jZdmpJUFVjalg4ZU0/view?usp=sharing"
],
[
"29",
"Eylül – Ekim 2004",
null
],
[
"27-28",
"Mayıs – Ağustos 2004",
"https://drive.google.com/file/d/0B3D9KPQAm1jZV2JaZDg4RjQ1S2M/view?usp=sharing"
],
[
"26",
"Mart – Nisan 2004",
"https://drive.google.com/file/d/0B3D9KPQAm1jZY0NsajNaZmI2ZWM/view?usp=sharing"
],
[
"25",
"Ocak – Şubat 2004",
"https://drive.google.com/file/d/0B3D9KPQAm1jZU3E1bWtUVDYwazQ/view?usp=sharing"
],
[
"24",
"Kasım – Aralık 2003",
"https://drive.google.com/file/d/0B3D9KPQAm1jZR0lGNVRVRkNNaEU/view?usp=sharing"
],
[
"23",
"Eylül – Ekim 2003",
"https://drive.google.com/file/d/0B3D9KPQAm1jZa29RallxajRMUEU/view?usp=sharing"
],
[
"22",
"Haziran – Ağustos 2003",
"https://drive.google.com/file/d/0B3D9KPQAm1jZWnpUVzhfV29tOUU/view?usp=sharing"
],
[
"21",
"Nisan – Mayıs 2003",
"https://drive.google.com/file/d/0B3D9KPQAm1jZNklmUU9hUXlBSms/view?usp=sharing"
],
[
"20",
"Şubat – Mart 2003",
"https://drive.google.com/file/d/0B3D9KPQAm1jZM1R2dWZ0eFphWUk/view?usp=sharing"
],
[
"19",
"Aralık 2002 – Ocak 2003",
"https://drive.google.com/file/d/0B3D9KPQAm1jZWUZvazhJTHozcnc/view?usp=sharing"
],
[
"18",
"Aralık 2002 – Ocak 2003 (özel)",
"https://drive.google.com/file/d/0B3D9KPQAm1jZQlItelJzSkJKVGs/view?usp=sharing"
],
[
"17",
"Temmuz – Kasım 2002",
"https://drive.google.com/file/d/0B3D9KPQAm1jZUTNUUEswTjhLWTQ/view?usp=sharing"
],
[
"16",
"Mayıs – Haziran 2002",
"https://drive.google.com/file/d/0B3D9KPQAm1jZRU96UTUzLU9aYnc/view?usp=sharing"
],
[
"15",
"Mart – Nisan 2002",
"https://drive.google.com/file/d/0B3D9KPQAm1jZNlVFYi1Jdkw0MTg/view?usp=sharing"
],
[
"14",
"Şubat – Mart 2002",
"https://drive.google.com/file/d/0B3D9KPQAm1jZQkdHQWlPOGZLNlk/view?usp=sharing"
],
[
"13",
"Mayıs – Haziran 2001",
"https://drive.google.com/file/d/0B3D9KPQAm1jZNTBkSHY3WDhDRGs/view?usp=sharing"
],
[
"12",
"Mart – Nisan 2001",
"https://drive.google.com/file/d/0B3D9KPQAm1jZeXg1cS1ZT181WDA/view?usp=sharing"
],
[
"11",
"08 Şubat 2001",
"https://drive.google.com/file/d/0B3D9KPQAm1jZTkxwNk82ZmVPQlE/view?usp=sharing"
],
[
"10B",
"23 Mayıs 2000",
"https://drive.google.com/file/d/0B3D9KPQAm1jZR2x4QVQ3aGVCQ3M/view?usp=sharing"
],
[
"10A",
"25 Şubat 2000",
"https://drive.google.com/file/d/0B3D9KPQAm1jZSUI0a1JXY0ktZGM/view?usp=sharing"
],
[
"9T",
"1999 Tepreş Özel Sayısı",
"https://drive.google.com/file/d/0B3D9KPQAm1jZNHpvUEJOR29RdHM/view?usp=sharing"
],
[
"9",
"1999",
"https://drive.google.com/file/d/0B3D9KPQAm1jZcFFnYmxWQll6dms/view?usp=sharing"
],
[
"8",
"1998 sayısı arşivde bulunmuyor",
null
],
[
"7",
"Mayıs 1997",
"https://drive.google.com/file/d/0B3D9KPQAm1jZdzhtaFVhd0tqbGc/view?usp=sharing"
],
[
"6",
"Mart 1997",
"https://drive.google.com/file/d/0B3D9KPQAm1jZZTdmNHBHb2NCX0E/view?usp=sharing"
],
[
"5",
"1996",
"https://drive.google.com/file/d/0B3D9KPQAm1jZVkcwUlh4eUU0a1U/view?usp=sharing"
],
[
"4",
"1995",
"https://drive.google.com/file/d/0B3D9KPQAm1jZWnFNQlJZOGw0cDA/view?usp=sharing"
],
[
"3",
"Mayıs – Haziran 1994",
"https://drive.google.com/file/d/0B3D9KPQAm1jZWnh3Rk9EdVo1cG8/view?usp=sharing"
],
[
"2",
"Mart – Nisan 1994",
"https://drive.google.com/file/d/0B3D9KPQAm1jZSWxZSzZMa1gyUjA/view?usp=sharing"
],
[
"1",
"Ocak – Şubat 1994",
"https://drive.google.com/file/d/0B3D9KPQAm1jZWmt3WUZDR3gzQ00/view?usp=sharing"
]
];
