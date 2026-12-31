'use strict';
window.B1Maps={"regions":{"atlas":{"worlds":["temple","council","market","olive","sky","voyage","castle","scroll","gallery","time"]}},"worlds":{"temple":{"name":"市民の遺跡","subject":"中学公民","pages":["temple","temple-dungeon"],"pin":[17.524,38.151]},"council":{"name":"大議事堂","subject":"高校公共","pages":["council","council-dungeon"],"pin":[25.658,39.745]},"market":{"name":"水車の市場","subject":"政治経済","pages":["market"],"pin":[14.294,54.623]},"olive":{"name":"哲学の庭","subject":"倫理","pages":["olive"],"pin":[26.914,56.854]},"sky":{"name":"地球儀の展望台","subject":"地理用語","pages":["sky"],"pin":[45.275,21.892]},"voyage":{"name":"潮風の港町","subject":"地名","pages":["voyage"],"pin":[40.311,75.027]},"castle":{"name":"赤旗の王城","subject":"高校世界史","pages":["castle","castle-dungeon"],"pin":[41.567,43.252]},"scroll":{"name":"桜の史料館","subject":"高校日本史","pages":["scroll","scroll-dungeon"],"pin":[91.148,39.957]},"gallery":{"name":"偉人の広場","subject":"歴史人物","pages":["gallery"],"pin":[46.711,61.849]},"time":{"name":"石碑の博物館","subject":"中学歴史","pages":["time"],"pin":[63.636,62.593]}},"pages":{"temple":{"key":"temple","world":"temple","title":"市民の遺跡","size":[1672,941],"nodes":[{"n":1,"id":"temple-1","xy":[176,832]},{"n":2,"id":"temple-2","xy":[872,743]},{"n":3,"id":"temple-3","xy":[1323,766]},{"n":4,"id":"temple-4","xy":[1462,574]},{"n":5,"id":"temple-5","xy":[847,416]},{"to":"temple-dungeon","at":5,"xy":[338,339]}],"paths":["M176 832 C239 898 531 889 681 794 Q767 743 872 743","M872 743 C971 725 1042 821 1323 766","M1323 766 Q1380 749 1410 684 L1462 574","M1462 574 L1517 454 Q1539 412 1376 417 L847 416","M847 416 L306 417 C138 462 185 362 337 363 L338 339"]},"temple-dungeon":{"key":"temple-dungeon","world":"temple","title":"地下神殿","size":[1672,941],"nodes":[{"to":"temple","at":5,"xy":[1445,803]},{"n":6,"id":"temple-6","xy":[747,785]},{"n":7,"id":"temple-7","xy":[158,465]},{"n":8,"id":"temple-8","xy":[714,248]},{"n":9,"id":"temple-9","xy":[1057,253]},{"n":10,"id":"temple-10","xy":[1405,308]}],"paths":["M1445 803 Q1460 859 1340 843 L747 785","M747 785 C217 713 219 705 233 595 Q230 556 181 504 Q164 469 158 465","M158 465 C164 360 322 344 418 305 C544 278 611 247 714 248","M714 248 C864 246 917 310 1057 253","M1057 253 C1150 232 1152 318 1405 308"],"occlusions":["M227 321 L295 321 L293 411 L226 411 Z","M1166 222 L1195 222 L1195 282 L1166 282Z"]},"council":{"key":"council","world":"council","title":"議会の丘・受付棟","size":[1672,941],"nodes":[{"n":1,"id":"council-1","xy":[199,849]},{"n":2,"id":"council-2","xy":[315,530]},{"n":3,"id":"council-3","xy":[830,546]},{"to":"council-dungeon","at":3,"xy":[1395,367]}],"paths":["M199 849 Q209 716 315 530","M315 530 Q568 547 830 546","M830 546 L1182 548 Q1471 551 1425 442 Q1396 409 1395 367"],"occlusions":["M218 614 L286 626 L280 706 L209 680 Z"]},"council-dungeon":{"key":"council-dungeon","world":"council","title":"大議事堂","size":[1672,941],"nodes":[{"to":"council","at":3,"xy":[202,838]},{"n":4,"id":"council-4","xy":[1305,601]},{"n":5,"id":"council-5","xy":[910,601]},{"n":6,"id":"council-6","xy":[523,601]},{"n":7,"id":"council-7","xy":[435,381]},{"n":8,"id":"council-8","xy":[796,381]},{"n":9,"id":"council-9","xy":[1168,379]},{"n":10,"id":"council-10","xy":[1366,304]}],"paths":["M202 838 Q194 858 240 858 L1491 858 Q1569 858 1561 822 C1558 750 1534 666 1512 626 Q1504 601 1463 601 L1305 601","M1305 601 L910 601","M910 601 L523 601","M523 601 L303 601 Q162 602 199 557 C218 491 303 435 350 401 Q375 381 435 381","M435 381 L796 381","M796 381 L1168 379","M1168 379 C1359 380 1365 349 1366 304"]},"market":{"key":"market","world":"market","title":"水車の市場・大商館","size":[1672,941],"nodes":[{"n":1,"id":"market-1","xy":[844,866]},{"n":2,"id":"market-2","xy":[842,697]},{"n":3,"id":"market-3","xy":[243,623]},{"n":4,"id":"market-4","xy":[368,172]},{"n":5,"id":"market-5","xy":[676,464]},{"n":6,"id":"market-6","xy":[1160,525]},{"n":7,"id":"market-7","xy":[1423,681]},{"n":8,"id":"market-8","xy":[1400,358]},{"n":9,"id":"market-9","xy":[958,450]},{"n":10,"id":"market-10","xy":[846,254]}],"paths":["M844 866 L842 697","M842 697 L488 695 Q406 709 243 623","M243 623 C-64 483 37 238 368 172","M368 172 C558 161 458 283 585 345 Q672 382 676 464","M676 464 C688 603 831 575 941 565 Q1010 563 1098 537 Q1127 525 1160 525","M1160 525 C1205 523 1283 563 1290 607 Q1300 670 1423 681","M1423 681 C1635 718 1673 409 1400 358","M1400 358 L1287 287 Q1274 232 1223 266 C1060 350 1176 407 958 450","M958 450 C941 451 928 425 906 410 Q853 392 846 254"],"occlusions":["M792 761 L898 761 L898 891 L878 891 L870 842 Q851 802 816 838 L815 894 L789 894Z","M734 704 L746 672 L756 704 Z"]},"olive":{"key":"olive","world":"olive","title":"哲学の庭","size":[1672,941],"nodes":[{"n":1,"id":"olive-1","xy":[598,712]},{"n":2,"id":"olive-2","xy":[355,639]},{"n":3,"id":"olive-3","xy":[237,406]},{"n":4,"id":"olive-4","xy":[364,268]},{"n":5,"id":"olive-5","xy":[877,228]},{"n":6,"id":"olive-6","xy":[1286,251]},{"n":7,"id":"olive-7","xy":[1450,367]},{"n":8,"id":"olive-8","xy":[1434,541]},{"n":9,"id":"olive-9","xy":[1227,683]},{"n":10,"id":"olive-10","xy":[1118,687]}],"paths":["M598 712 C511 678 407 692 355 639","M355 639 C215 569 144 517 237 406","M237 406 C224 326 268 299 364 268","M364 268 C467 219 653 218 877 228","M877 228 C1022 209 1183 220 1286 251","M1286 251 Q1422 312 1450 367","M1450 367 Q1488 453 1434 541","M1434 541 C1409 593 1338 624 1227 683","M1227 683 Q1176 704 1118 687"],"occlusions":["M1250 644 L1281 612 L1362 618 L1361 800 L1304 777 L1274 727 L1287 667 L1250 662Z"]},"sky":{"key":"sky","world":"sky","title":"南北の天空塔","size":[1672,941],"nodes":[{"n":1,"id":"sky-1","xy":[323,824]},{"n":2,"id":"sky-2","xy":[171,619]},{"n":3,"id":"sky-3","xy":[235,496]},{"n":4,"id":"sky-4","xy":[357,364]},{"n":5,"id":"sky-5","xy":[840,149]},{"n":6,"id":"sky-6","xy":[1167,237]},{"n":7,"id":"sky-7","xy":[1336,337]},{"n":8,"id":"sky-8","xy":[1484,496]},{"n":9,"id":"sky-9","xy":[1318,644]},{"n":10,"id":"sky-10","xy":[1449,823]}],"paths":["M323 824 C245 767 88 800 171 619","M171 619 C227 571 386 588 235 496","M235 496 Q167 432 301 404 Q355 399 357 364","M357 364 C415 300 281 307 297 263 Q314 212 443 210 C520 140 547 151 840 149","M840 149 C1010 147 1136 148 1139 186 Q1123 226 1167 237","M1167 237 C1187 257 1346 240 1336 337","M1336 337 C1350 361 1497 346 1504 392 C1580 440 1587 486 1484 496","M1484 496 C1347 496 1228 501 1227 556 Q1218 591 1276 615 Q1317 627 1318 644","M1318 644 C1329 699 1196 709 1222 789 Q1255 885 1449 823"]},"voyage":{"key":"voyage","world":"voyage","title":"東西の大航路","size":[1672,941],"nodes":[{"n":1,"id":"voyage-1","xy":[882,814]},{"n":2,"id":"voyage-2","xy":[554,719]},{"n":3,"id":"voyage-3","xy":[202,534]},{"n":4,"id":"voyage-4","xy":[178,392]},{"n":5,"id":"voyage-5","xy":[150,168]},{"n":6,"id":"voyage-6","xy":[451,201]},{"n":7,"id":"voyage-7","xy":[708,230]},{"n":8,"id":"voyage-8","xy":[1015,267]},{"n":9,"id":"voyage-9","xy":[1319,232]},{"n":10,"id":"voyage-10","xy":[1486,402]}],"paths":["M882 814 L813 795 Q786 792 744 731 Q703 658 554 719","M554 719 C393 745 500 662 292 659 Q215 648 177 628 L244 561 L202 534","M202 534 L167 508 L276 419 Q221 408 178 392","M178 392 C26 349 270 345 182 277 C109 234 24 195 150 168","M150 168 Q181 162 211 195 C271 230 336 127 451 201","M451 201 C499 248 447 244 564 254 Q638 231 708 230","M708 230 Q818 229 902 252 Q966 273 1015 267","M1015 267 Q1096 263 1094 224 C1100 176 1315 176 1319 232","M1319 232 C1326 258 1250 277 1313 314 Q1349 332 1321 352 C1294 387 1399 411 1486 402"]},"castle":{"key":"castle","world":"castle","title":"王国の城下","size":[1672,941],"nodes":[{"n":1,"id":"castle-1","xy":[239,839]},{"n":2,"id":"castle-2","xy":[474,644]},{"n":3,"id":"castle-3","xy":[762,583]},{"n":4,"id":"castle-4","xy":[1114,547]},{"n":5,"id":"castle-5","xy":[1360,355]},{"to":"castle-dungeon","at":5,"xy":[1442,230]}],"paths":["M239 839 C248 834 290 809 311 798 C332 787 384 767 403 757 C422 747 449 733 455 722 C461 711 448 681 450 671 C452 661 459 651 474 644","M474 644 C489 637 537 627 562 620 C587 613 642 597 668 592 C694 587 732 585 762 583","M762 583 C792 581 864 582 899 578 C934 574 1000 556 1028 552 C1056 548 1084 549 1114 547","M1114 547 C1144 545 1233 541 1261 538 C1289 535 1313 529 1330 522 C1347 515 1374 497 1390 481 C1406 465 1452 411 1453 398 C1454 385 1406 389 1394 383 C1382 377 1362 361 1360 355","M1360 355 C1358 349 1367 340 1379 336 C1391 332 1442 331 1451 322 C1460 313 1446 278 1445 266 C1444 254 1442 235 1442 230"],"occlusions":["M281 773 L314 773 315 855 284 854Z"]},"castle-dungeon":{"key":"castle-dungeon","world":"castle","title":"赤旗の王城","size":[1672,941],"nodes":[{"to":"castle","at":5,"xy":[1484,632]},{"n":6,"id":"castle-6","xy":[1156,656]},{"n":7,"id":"castle-7","xy":[773,656]},{"n":8,"id":"castle-8","xy":[449,656]},{"n":9,"id":"castle-9","xy":[822,388]},{"n":10,"id":"castle-10","xy":[1357,384]}],"paths":["M1484 632 C1481 635 1501 651 1458 654 C1415 657 1245 656 1156 656","M1156 656 C1067 656 865 656 773 656","M773 656 C681 656 491 660 449 656","M449 656 C407 652 445 637 447 622 C449 607 459 568 467 542 C475 516 495 445 506 425 C517 405 511 392 552 387 C593 382 717 388 822 388","M822 388 C927 388 1287 385 1357 384"]},"scroll":{"key":"scroll","world":"scroll","title":"千年絵巻・上巻","size":[1672,941],"nodes":[{"n":1,"id":"scroll-1","xy":[1393,707]},{"n":2,"id":"scroll-2","xy":[1170,648]},{"n":3,"id":"scroll-3","xy":[806,589]},{"n":4,"id":"scroll-4","xy":[545,547]},{"n":5,"id":"scroll-5","xy":[354,607]},{"to":"scroll-dungeon","at":5,"xy":[153,654]}],"paths":["M1393 707 C1386 702 1352 678 1340 671 C1328 664 1313 656 1300 653 C1287 650 1257 648 1240 647 C1223 646 1191 649 1170 648","M1170 648 C1149 647 1106 648 1078 641 C1050 634 977 600 956 593 C935 586 933 588 913 587 C894 586 828 588 806 589","M806 589 C784 590 762 594 742 593 C722 592 672 584 651 580 C630 576 596 564 582 560 C568 556 555 546 545 547","M545 547 C535 548 520 565 506 571 C492 577 461 587 441 592 C421 597 376 604 354 607","M354 607 C332 610 293 611 275 614 C257 617 228 626 212 631 C196 636 161 651 153 654"]},"scroll-dungeon":{"key":"scroll-dungeon","world":"scroll","title":"千年絵巻・下巻","size":[1672,941],"nodes":[{"to":"scroll","at":5,"xy":[1493,654]},{"n":6,"id":"scroll-6","xy":[1240,567]},{"n":7,"id":"scroll-7","xy":[1028,606]},{"n":8,"id":"scroll-8","xy":[751,636]},{"n":9,"id":"scroll-9","xy":[360,530]},{"n":10,"id":"scroll-10","xy":[310,349]}],"paths":["M1493 654 C1478 652 1401 648 1377 640 C1353 632 1326 601 1308 592 C1290 583 1258 570 1240 567","M1240 567 C1222 564 1187 567 1170 570 C1153 573 1120 587 1107 592 C1094 597 1080 608 1070 610 C1060 612 1049 603 1028 606","M1028 606 C1007 609 937 627 912 632 C887 637 859 641 838 642 C817 643 782 639 751 636","M751 636 C720 633 634 623 596 619 C558 615 487 613 461 608 C435 603 411 592 398 582 C385 572 368 543 360 530","M360 530 C352 517 342 494 338 484 C334 474 335 466 332 453 C329 440 318 400 315 386 C312 372 311 354 310 349"],"occlusions":["M1325 600L1347 600L1347 663L1325 663Z","M1072 582L1092 582L1092 639L1072 639Z"]},"gallery":{"key":"gallery","world":"gallery","title":"肖像の回廊","size":[1672,941],"nodes":[{"n":1,"id":"gallery-1","xy":[140,845]},{"n":2,"id":"gallery-2","xy":[353,864]},{"n":3,"id":"gallery-3","xy":[832,868]},{"n":4,"id":"gallery-4","xy":[1230,865]},{"n":5,"id":"gallery-5","xy":[1441,532]},{"n":6,"id":"gallery-6","xy":[1401,396]},{"n":7,"id":"gallery-7","xy":[838,319]},{"n":8,"id":"gallery-8","xy":[568,319]},{"n":9,"id":"gallery-9","xy":[213,444]},{"n":10,"id":"gallery-10","xy":[840,543]}],"paths":["M140 845 C146 847 156 861 184 863 C212 865 288 863 353 864","M353 864 C418 865 633 867 686 868 C739 869 742 873 761 873 C780 873 771 869 832 868","M832 868 C893 867 1166 866 1230 865","M1230 865 C1294 864 1299 861 1321 858 C1343 855 1381 846 1398 840 C1415 834 1443 819 1452 811 C1461 803 1471 785 1469 775 C1467 765 1442 741 1433 731 C1424 721 1407 706 1402 696 C1397 686 1391 664 1393 652 C1395 640 1409 617 1415 601 C1421 585 1436 548 1441 532","M1441 532 C1446 516 1454 493 1453 480 C1452 467 1437 440 1430 429 C1423 418 1414 406 1401 396","M1401 396 C1388 386 1351 362 1330 354 C1309 346 1260 337 1240 333 C1221 329 1215 323 1180 321 C1145 319 1018 319 974 319 C930 319 891 319 838 319","M838 319 C785 319 618 318 568 319","M568 319 C518 320 475 323 450 325 C425 327 392 331 374 335 C356 339 328 348 313 355 C298 362 273 380 260 392 C247 404 221 431 213 444","M213 444 C205 457 198 479 197 489 C196 499 200 514 204 522 C208 530 220 544 228 549 C236 554 240 560 269 562 C298 564 409 563 452 563 C495 563 568 565 596 563 C624 561 654 551 671 548 C688 545 702 543 724 542 C746 541 825 543 840 543"],"occlusions":["M476 902L487 875L510 876L525 858L543 854L578 872L604 908Z","M990 915L1008 882L1023 865L1050 856L1095 876L1102 912Z","M759 508L780 508L766 558L748 558Z"]},"time":{"key":"time","world":"time","title":"時の階廊","size":[1672,941],"nodes":[{"n":1,"id":"time-1","xy":[169,823]},{"n":2,"id":"time-2","xy":[582,841]},{"n":3,"id":"time-3","xy":[1152,842]},{"n":4,"id":"time-4","xy":[1302,565]},{"n":5,"id":"time-5","xy":[840,564]},{"n":6,"id":"time-6","xy":[408,566]},{"n":7,"id":"time-7","xy":[276,350]},{"n":8,"id":"time-8","xy":[582,350]},{"n":9,"id":"time-9","xy":[892,350]},{"n":10,"id":"time-10","xy":[1446,336]}],"paths":["M169 823 C178 826 184 841 238 843 C292 845 463 841 582 841","M582 841 C701 841 1046 842 1152 842","M1152 842 C1258 842 1354 845 1394 844 C1434 843 1444 849 1460 832 C1476 815 1501 745 1516 714 C1531 683 1568 609 1577 590 C1586 571 1619 568 1583 565 C1547 562 1399 565 1302 565","M1302 565 C1205 565 956 564 840 564","M840 564 C724 564 490 566 408 566","M408 566 C326 566 243 567 212 563 C181 559 185 550 168 536 C151 522 96 465 84 452 C72 439 69 448 74 435 C79 422 115 366 125 354 C135 342 128 347 148 346 C168 345 220 349 276 350","M276 350 C332 351 502 350 582 350","M582 350 C662 350 806 350 892 350","M892 350 C978 350 1187 349 1244 348 C1301 347 1301 346 1327 344 C1353 342 1431 337 1446 336"],"occlusions":["M1507 543H1529V581H1507Z","M199 304H221V362H199Z"]}},"stages":{"temple-1":{"name":"地底の門"},"temple-2":{"name":"水鏡の橋"},"temple-3":{"name":"倒れた円柱"},"temple-4":{"name":"東の大階段"},"temple-5":{"name":"五連橋"},"temple-6":{"name":"列柱の小道"},"temple-7":{"name":"古い石門"},"temple-8":{"name":"滝上の橋"},"temple-9":{"name":"聖火の回廊"},"temple-10":{"name":"双子の演壇"},"council-1":{"name":"大階段の門"},"council-2":{"name":"議会の玄関"},"council-3":{"name":"陳情の間"},"council-4":{"name":"東の委員会室"},"council-5":{"name":"予算の長机"},"council-6":{"name":"西の委員会室"},"council-7":{"name":"傍聴席"},"council-8":{"name":"討議の通路"},"council-9":{"name":"半円の議場"},"council-10":{"name":"黄金の議長席"},"market-1":{"name":"城門通り"},"market-2":{"name":"噴水広場・南"},"market-3":{"name":"青果市場"},"market-4":{"name":"丘の商店街"},"market-5":{"name":"噴水広場・水車前"},"market-6":{"name":"荷運び橋"},"market-7":{"name":"倉庫街"},"market-8":{"name":"両替所"},"market-9":{"name":"噴水広場・北東"},"market-10":{"name":"大商館"},"olive-1":{"name":"はじめの問い"},"olive-2":{"name":"思索の小径"},"olive-3":{"name":"知の泉"},"olive-4":{"name":"対話の柱廊"},"olive-5":{"name":"消えない灯火"},"olive-6":{"name":"蜂の木陰"},"olive-7":{"name":"沈黙の長椅子"},"olive-8":{"name":"手紙の石段"},"olive-9":{"name":"花の演壇"},"olive-10":{"name":"ふたたびの問い"},"sky-1":{"name":"草原の旅立ち"},"sky-2":{"name":"凍てつく林"},"sky-3":{"name":"火山岩の尾根"},"sky-4":{"name":"雪解けの泉"},"sky-5":{"name":"北極の氷海"},"sky-6":{"name":"風穴の峠"},"sky-7":{"name":"青く光る滝"},"sky-8":{"name":"花の草地"},"sky-9":{"name":"南の貿易風"},"sky-10":{"name":"南風の祭壇"},"voyage-1":{"name":"潮騒の波止場"},"voyage-2":{"name":"西風の丘"},"voyage-3":{"name":"岩壁の階段"},"voyage-4":{"name":"岬の荷捌き場"},"voyage-5":{"name":"西方の岩山"},"voyage-6":{"name":"雪の支流"},"voyage-7":{"name":"大河の橋"},"voyage-8":{"name":"蝶の平野"},"voyage-9":{"name":"東風の河岸"},"voyage-10":{"name":"東方の河口"},"castle-1":{"name":"南の城門"},"castle-2":{"name":"王家の厩舎"},"castle-3":{"name":"衛兵の武器庫"},"castle-4":{"name":"備蓄庫"},"castle-5":{"name":"東階段の踊り場"},"castle-6":{"name":"王立図書室"},"castle-7":{"name":"紋章の広間"},"castle-8":{"name":"西階段のふもと"},"castle-9":{"name":"薔薇の回廊"},"castle-10":{"name":"赤旗の玉座"},"scroll-1":{"name":"竪穴の集落"},"scroll-2":{"name":"花咲く都"},"scroll-3":{"name":"武家の屋敷"},"scroll-4":{"name":"城下町の辻"},"scroll-5":{"name":"街道の宿場"},"scroll-6":{"name":"太鼓橋"},"scroll-7":{"name":"明治の港"},"scroll-8":{"name":"商家の土蔵"},"scroll-9":{"name":"桜の参道"},"scroll-10":{"name":"桜舞う道場"},"gallery-1":{"name":"記録の玄関"},"gallery-2":{"name":"蝶の小額"},"gallery-3":{"name":"手記の机"},"gallery-4":{"name":"絵の具の箱"},"gallery-5":{"name":"文人の画架"},"gallery-6":{"name":"仮面の間"},"gallery-7":{"name":"古文書の壁"},"gallery-8":{"name":"見つめる肖像"},"gallery-9":{"name":"金の縁飾り"},"gallery-10":{"name":"絵師の画架"},"time-1":{"name":"地中の石扉"},"time-2":{"name":"発掘の小道"},"time-3":{"name":"古代の石像"},"time-4":{"name":"中世の記録"},"time-5":{"name":"騎士の甲冑"},"time-6":{"name":"時代の継ぎ目"},"time-7":{"name":"機械仕掛けの棚"},"time-8":{"name":"近代の工房"},"time-9":{"name":"星刻の歯車"},"time-10":{"name":"巨大な砂時計"}}};
'use strict';
// 配置確認用。実績・出題・公開用の原データは書き換えない。
(() => {
  const data = window.B1Maps;
  const worlds = data.regions.atlas.worlds;
  const names = {scroll:'千年街道'};
  const pages = Object.fromEntries(worlds.flatMap(w => data.worlds[w].pages)
    .map(key => [key, structuredClone(data.pages[key])]));
  const edited = new Set(['scroll','scroll-dungeon','voyage']);
  const agora = new Set(['council','market','olive']);
  function asset(key, before) {
    if (!before && key === 'region') return 'art/region-river.webp?v=6b40863f6a87';
    if (!before && key === 'castle') return 'art/castle-clear.webp';
    if (!before && edited.has(key)) return 'art/' + key + '.webp';
    if (!before && agora.has(key)) return 'art/agora/' + key + '.webp';
    return 'original/' + key + '.webp';
  }

  // 1672 × 941 の論理座標。画面端の道標で山里と港町を結ぶ。
  const village = pages.scroll, port = pages['scroll-dungeon'];
  village.title = names.scroll + '・山里';
  village.nodes[5].xy = [110,723];
  village.paths[4] = 'M354 607 C277 617 204 623 177 675 Q172 714 110 723';
  port.title = names.scroll + '・港町';
  port.nodes[0].xy = [1545,655];
  port.paths[0] = 'M1545 655 Q1460 676 1380 639 Q1310 565 1240 567';
  port.paths[1] = 'M1240 567 Q1165 566 1095 614 L1028 606';
  port.occlusions = ['M1329 601h14v62h-14Z','M1073 581h15v59h-15Z'];

  // 王城を西に戻す。東端の石段から高台に折り返す。
  const castle = pages.castle;
  [[239,839],[574,699],[978,640],[1317,597],[932,322],[646,256]]
    .forEach((xy,i) => { castle.nodes[i].xy = xy; });
  castle.paths = [
    'M239 839 C340 834 320 757 408 733 Q450 715 574 699',
    'M574 699 C827 685 838 647 978 640',
    'M978 640 Q1120 627 1317 597',
    'M1317 597 C1450 584 1543 565 1543 539 L1537 464 L1472 352 C1425 294 1178 298 932 322',
    'M932 322 Q841 341 710 334 Q659 328 646 256'
  ];
  delete castle.occlusions;

  const voyage = pages.voyage;
  voyage.nodes[0].xy = [915,740];
  voyage.paths[0] = 'M915 740 Q845 735 754 758 L713 706 C672 670 618 723 554 719';
  voyage.paths[1] = 'M554 719 C450 741 452 668 337 666 Q242 666 178 627 L246 564 L202 534';

  const notes = {
    temple:'市民の遺跡から地下神殿へ。地上と地下の配置は現行のままです。',
    council:'石のテラスから議会の丘を登ります。下端の本の小口を石組みに替えました。',
    market:'水車を囲む市場。紙の端や革表紙の代わりに、岩と植え込みが続きます。',
    olive:'オリーブの木を巡る庭です。下隅の装飾枠を外し、書見台の本は残しました。',
    sky:'展望台の地球儀の中へ。南北の天空塔と空に浮かぶ地形はそのままです。',
    voyage:'半円の港と二つの灯台が目印。西の岩壁を上り、大河を渡って東の河口へ進みます。',
    castle:'南の城門から太陽の紋章の厩舎、青いドーム、海辺の朱楼へ。東階段を上り、高台の道を西へ戻ると赤旗の王城です。',
    scroll:'山里の竪穴の集落から城下町と宿場を抜け、太鼓橋を渡って港町へ。桜の参道の先に道場があります。',
    gallery:'広場の額の奥にガラス屋根の展示館を置きました。扉の先は屋内の「肖像の回廊」です。',
    time:'砂時計が目印の博物館です。館内の時の階廊は現行のままです。'
  };
  const entrance = {
    temple:[16.8,39.8], council:[25.7,41.6], market:[14.6,56.4], olive:[26.8,58.2],
    sky:[45.1,24], voyage:[39.3,78], castle:[39.6,42.1], scroll:[87,48.3],
    gallery:[46.6,59.6], time:[63.7,64.1]
  };
  // 屋根・港口を空ける。地名と科目名を同じ札に載せる。
  const labels = {
    temple:[11.2,23], council:[26,19.2], market:[9.8,67.3], olive:[25.8,65.6],
    sky:[45,5.5], voyage:[39.4,93.4], castle:[40.6,30], scroll:[89.8,20.5],
    gallery:[50.9,71.4], time:[66.8,70.6]
  };
  window.AtlasReview = {worlds, names, pages, asset, notes, entrance, labels};
})();

'use strict';
// 地域図と詳細図を並べた際に、港からたどる街道が一致するようにする。
(() => {
  const preview = window.AtlasReview;
  preview.oldLabels = {...preview.labels};
  const garden = preview.pages.olive;
  // 左側の門を出発し、右側の門へ戻る。⑩から①への新たな解放線は描かない。
  garden.nodes[0].xy = [765,728];
  garden.nodes[9].xy = [907,728];
  garden.paths[0] = 'M765 728 C656 693 531 696 355 639';
  garden.paths[8] = 'M1227 683 C1145 657 1081 715 1015 733 Q953 758 907 728';
  garden.occlusions.push('M920 729H976V818H920Z');
  preview.notes.olive = '門の左側で「はじめの問い」。オリーブの木を一周し、門の右側で「ふたたびの問い」に出会います。';
  preview.notes.voyage = '南の潮風の港町から西の石段へ。三連アーチ橋で川を渡り、花畑を抜けて東の青い屋根の港に向かいます。';
  preview.entrance.voyage = [37.5,87.3];
  // 南岸の橋と河口が隠れない位置に地名札を移す。
  Object.assign(preview.labels, {
    market:[8.9,41.1], olive:[25.8,63.8], voyage:[19.6,94.4],
    castle:[37.8,20.8], scroll:[76.6,46.5],
    gallery:[50,46.1], time:[74.1,59.9]
  });
})();

'use strict';
(() => {
  const source = window.B1Maps, plan = window.AtlasReview;
  const $ = id => document.getElementById(id);
  const region = 'region', worlds = plan.worlds;
  let key = region, pick = worlds.indexOf('voyage'), before = false;
  const pages = () => before ? source.pages : plan.pages;
  const worldName = w => (!before && plan.names[w]) || source.worlds[w].name;
  const here = () => key === region ? null : pages()[key];
  const world = () => here()?.world ?? worlds[pick];
  const count = () => here()?.nodes.length ?? worlds.length;
  const active = () => here()?.nodes[pick];
  function choices() {
    const select = $('where');
    select.replaceChildren(new Option('アトラス大陸 全図',region));
    for (const w of worlds) {
      const group = document.createElement('optgroup');
      const entry = source.worlds[w];
      group.label = worldName(w) + ' ／ ' + entry.subject;
      for (const k of entry.pages) group.append(new Option(entry.subject + ' ｜ ' + pages()[k].title,k));
      select.append(group);
    }
    select.value = key;
  }
  function marker(x,y,label,kind,i) {
    const pin = document.createElement('button');
    pin.className = 'pin ' + kind;
    pin.style.left = x + '%';
    pin.style.top = y + '%';
    pin.setAttribute('aria-label',label);
    pin.addEventListener('focus', () => { pick = i; info(); });
    pin.addEventListener('click', () => {
      pick = i;
      if (key === region || active()?.to) enter();
      else info();
    });
    $('layer').append(pin);
    return pin;
  }
  function svg(name,attrs,parent) {
    const el = document.createElementNS('http://www.w3.org/2000/svg',name);
    for (const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
    parent.append(el);
    return el;
  }
  function drawRegion() {
    const lines = svg('svg',{viewBox:'0 0 1672 941','aria-hidden':true},$('layer'));
    worlds.forEach((w,i) => {
      const entry = source.worlds[w];
      const [x,y] = before ? entry.pin : plan.entrance[w];
      const [u,v] = before ? plan.oldLabels[w] : plan.labels[w];
      const a = x * 16.72, b = y * 9.41;
      svg('path',{d:'M'+a+' '+b+'L'+u*16.72+' '+v*9.41,class:'leader'},lines);
      svg('circle',{cx:a,cy:b,r:8,class:'anchor'},lines);
      const name = worldName(w);
      const pin = marker(u,v,name + ' ' + entry.subject,'city',i);
      const subject = document.createElement('span');
      subject.textContent = entry.subject;
      pin.textContent = name;
      pin.append(subject);
    });
  }
  function drawPage(p) {
    const [width,height] = p.size;
    const s = svg('svg',{viewBox:'0 0 '+width+' '+height,'aria-hidden':true},$('layer'));
    const mask = svg('mask',{id:'cut'},svg('defs',{},s));
    svg('rect',{x:0,y:0,width,height,fill:'white'},mask);
    (p.occlusions || []).forEach(d => svg('path',{d,fill:'black'},mask));
    const way = svg('g',{mask:'url(#cut)'},s);
    for (const d of p.paths) for (const c of ['rim','dots']) svg('path',{d,class:c},way);
    p.nodes.forEach((n,i) => {
      const tag = n.to ? '移動先：' + pages()[n.to].title : n.n + '　' + source.stages[n.id].name;
      const pin = marker(n.xy[0]*100/width,n.xy[1]*100/height,tag,n.to ? 'gate' : 'stage',i);
      pin.textContent = n.to ? (i === 0 ? '戻' : '進') : n.n;
      pin.title = tag;
    });
  }
  function info() {
    $('layer').querySelectorAll('button').forEach((pin,i) => {
      pin.setAttribute('aria-current',String(i === pick));
    });
    const group = source.worlds[world()];
    const n = active();
    $('prev').disabled = key !== region && pick === 0;
    $('next').disabled = key !== region && pick === count()-1;
    if (key === region) {
      $('heading').textContent = worldName(world())+'　／　'+group.subject;
      $('note').textContent = before ? '現行の地域図です。地名を選ぶと、その場所の地図に入れます。' : plan.notes[world()];
      $('go').textContent = '地図を開く（Space）';
    } else {
      const title = n.to ? '移動先：'+pages()[n.to].title : n.n+'　'+source.stages[n.id].name;
      $('heading').textContent = here().title+'　／　'+title;
      $('note').textContent = before ? '現行の配置です。修正案に戻すと、同じ地点を比較できます。' :
        n.to ? gateNote(n) : plan.notes[world()];
      $('go').textContent = n.to ? '道を進む（Space）' : pick === count()-1 ? '地域図へ（Space）' : '次の地点（Space）';
    }
  }
  function gateNote(n) {
    if (world() === 'scroll') return '赤い紐を巻いた道標が峠の目印。山里の宿場と、港町の太鼓橋を結びます。';
    return here().title+'から'+pages()[n.to].title+'へ移動します。';
  }
  function draw() {
    $('before').setAttribute('aria-pressed',String(before));
    $('proposed').setAttribute('aria-pressed',String(!before));
    $('back').disabled = key === region;
    $('base').alt = key === region ? 'アトラス大陸の地域図' : here().title;
    $('failed').hidden = true;
    $('field').setAttribute('aria-busy','true');
    $('base').src = plan.asset(key,before);
    choices();
    $('layer').replaceChildren();
    if (key === region) drawRegion();
    else drawPage(here());
    info();
  }
  function jump(k,i) {
    const page = pages()[k];
    pick = i ?? (k === region ? worlds.indexOf(world()) : page.nodes.findIndex(n => n.id));
    key = k;
    if (location.protocol === 'https:') history.replaceState(null,'','#'+k);
    draw();
  }
  function move(by) {
    const next = pick + by;
    if (key === region) pick = (next + count()) % count();
    else if (next >= 0 && next < count()) pick = next;
    info();
    if (document.activeElement.closest('#layer')) $('layer').querySelector('[aria-current=true]')?.focus();
  }
  function enter() {
    const n = active();
    if (key === region) jump(source.worlds[world()].pages[0]);
    else if (n.to) {
      const dest = pages()[n.to].nodes;
      jump(n.to,dest.findIndex(p => p.to === key) === 0 ? 1 : dest.length - 2);
    } else if (pick === count()-1) jump(region);
    else move(1);
  }
  $('base').onload = () => $('field').removeAttribute('aria-busy');
  $('base').onerror = () => { $('field').removeAttribute('aria-busy'); $('failed').hidden = false; };
  $('back').onclick = () => jump(region);
  $('proposed').onclick = () => { before = false; draw(); };
  $('before').onclick = () => { before = true; draw(); };
  $('where').onchange = e => { jump(e.target.value); e.target.blur(); };
  $('routes').onchange = e => { $('layer').hidden = !e.target.checked; e.target.blur(); };
  $('prev').onclick = () => move(-1);
  $('next').onclick = () => move(1);
  $('go').onclick = enter;
  document.addEventListener('keydown',e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing || e.target.matches('select,input')) return;
    const steps = {ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1};
    if (steps[e.key]) { e.preventDefault(); move(steps[e.key]); }
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) enter(); }
    if (e.key === 'Escape' && key !== region) { e.preventDefault(); jump(region); }
  });
  const start = location.hash.slice(1);
  if(Object.hasOwn(plan.pages,start)) jump(start); else draw();
})();
