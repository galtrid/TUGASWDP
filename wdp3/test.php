<?php

//kebelet ee

function statusLulus(float $rataRata){
    if($rataRata > 75 && $rataRata < 100){
        return "lulus";
    }

    return "belum lulus";
}

$okeenga = statusLulus(50.5);
$anjir = 'test';

//html special characters ngeprint literal strin

echo "<h1>Halo dari PHP</h1>";
echo "<p>Status: " . $okeenga . "</p>";
echo "<p>Variabel anjir: " . $anjir . "</p>";

echo htmlspecialchars("<h1>Ini tidak jadi heading</h1>");
//ada pake numebr format giut

?>



<h2>Ini HTML langsung, tanpa echo</h2>
<p>Status pakai echo: <?php echo $okeenga; ?></p>
<p>Status pakai versi singkat: <?= $okeenga ?></p>
