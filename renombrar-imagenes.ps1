# Renombra las fotos de 'Imagenes elementos' segun los elementos registrados.
# Uso: clic derecho > Ejecutar con PowerShell, o en PowerShell:  .\renombrar-imagenes.ps1
$ErrorActionPreference = 'Stop'
$dir = Join-Path $PSScriptRoot 'Imagenes elementos'
$cambios = @(
  @('IMG_20261205_061054.jpg', 'Lista - casullas estola y capas pluviales.jpg'),
  @('IMG_20261205_061117.jpg', 'Lista - libros.jpg'),
  @('IMG-20261204-WA0002.jpg', 'Armario de los Santos Oleos con anforas.jpg'),
  @('IMG-20261204-WA0003.jpg', 'Cruz procesional.jpg'),
  @('IMG-20261204-WA0004.jpg', 'Pedestales porta velas.jpg'),
  @('IMG-20261204-WA0005.jpg', 'Lista - estolas cubre ambones y objetos.jpg'),
  @('IMG-20261204-WA0006.jpg', 'Recipiente dorado con tapa y cruz - hisopo - campanilla.jpg'),
  @('IMG-20261204-WA0007.jpg', 'Atril de madera.jpg'),
  @('IMG-20261204-WA0008.jpg', 'Atril de madera 2.jpg'),
  @('IMG-20261204-WA0009.jpg', 'Rack de audio.jpg'),
  @('IMG-20261204-WA0010.jpg', 'Custodia dorada con cruz.jpg'),
  @('IMG-20261204-WA0011.jpg', 'Acetre con hisopo.jpg'),
  @('IMG-20261204-WA0012.jpg', 'Recipiente metalico con asas.jpg'),
  @('IMG-20261204-WA0013.jpg', 'Patena 1.jpg'),
  @('IMG-20261204-WA0014.jpg', 'Porta vela.jpg'),
  @('IMG-20261204-WA0015.jpg', 'Patena 2.jpg'),
  @('IMG-20261204-WA0016.jpg', 'Patena 3.jpg'),
  @('IMG-20261204-WA0017.jpg', 'Mueble de puertas y cajones.jpg'),
  @('IMG-20261204-WA0018.jpg', 'Concha bautismal de nacar.jpg'),
  @('IMG-20261204-WA0019.jpg', 'Armario de manteles.jpg'),
  @('IMG-20261204-WA0020.jpg', 'Patena 4.jpg'),
  @('IMG-20261204-WA0021.jpg', 'Palia blanca con franja verde.jpg'),
  @('IMG-20261204-WA0022.jpg', 'Bandeja metalica ovalada.jpg'),
  @('IMG-20261204-WA0023.jpg', 'Bandeja metalica rectangular.jpg'),
  @('IMG-20261204-WA0024.jpg', 'Atril de madera pequeno.jpg'),
  @('IMG-20261204-WA0025.jpg', 'Jarro y jofaina de bronce.jpg'),
  @('IMG-20261204-WA0026.jpg', 'Armario de estolas y ornamentos.jpg'),
  @('IMG-20261204-WA0027.jpg', 'Lienzos de altar.jpg'),
  @('IMG-20261204-WA0028.jpg', 'Albas.jpg'),
  @('IMG-20261204-WA0029.jpg', 'Crismeras con bandeja.jpg'),
  @('IMG-20261204-WA0030.jpg', 'Cuenco de ceramica.jpg'),
  @('IMG-20261204-WA0031.jpg', 'Armario de casullas.jpg'),
  @('IMG-20261204-WA0032.jpg', 'Cirio pascual con soporte de madera.jpg'),
  @('IMG-20261204-WA0033.jpg', 'Campana de mano Jerusalen.jpg'),
  @('IMG-20261204-WA0034.jpg', 'Cuenco de madera con interior de nacar.jpg'),
  @('IMG-20261204-WA0035.jpg', 'Comoda de cajones.jpg'),
  @('IMG-20261204-WA0036.jpg', 'Recipientes metalicos con tapa.jpg'),
  @('IMG-20261204-WA0037.jpg', 'Escritorio.jpg'),
  @('IMG-20261204-WA0038.jpg', 'Vinajeras de vidrio con bandeja rectangular.jpg'),
  @('IMG-20261204-WA0039.jpg', 'Custodia de rayos dorada.jpg'),
  @('IMG-20261204-WA0040.jpg', 'Armarios empotrados.jpg'),
  @('IMG-20261204-WA0041.jpg', 'Vinajeras decoradas con bandeja redonda.jpg'),
  @('IMG-20261204-WA0042.jpg', 'Porta cirios.jpg'),
  @('IMG-20261204-WA0043.jpg', 'Vinajeras doradas con bandeja.jpg'),
  @('IMG-20261204-WA0044.jpg', 'Armarios empotrados 2.jpg'),
  @('IMG-20261204-WA0045.jpg', 'Leccionario IIb Ferial semanas XII a XXXIV.jpg'),
  @('IMG-20261204-WA0046.jpg', 'Pasion de Nuestro Senor Jesucristo - lectura compartida.jpg'),
  @('IMG-20261204-WA0047.jpg', 'Leccionario I y Misal Romano.jpg'),
  @('IMG-20261204-WA0048.jpg', 'Celebracion del Matrimonio - texto para los contrayentes.jpg'),
  @('IMG-20261204-WA0049.jpg', 'Textos de la Misa de San Alberto Hurtado.jpg'),
  @('IMG-20261204-WA0050.jpg', 'Bendicional pastoral para diversas circunstancias.jpg'),
  @('IMG-20261204-WA0051.jpg', 'Leccionario Propio de los Santos y La Santa Biblia.jpg'),
  @('IMG-20261204-WA0052.jpg', 'Ritual del Bautismo de Ninos y Ritual de las Exequias.jpg'),
  @('IMG-20261204-WA0053.jpg', 'Ritual - Confirmacion.jpg'),
  @('IMG-20261204-WA0054.jpg', 'Bendicional pastoral para diversas circunstancias 2.jpg'),
  @('IMG-20261204-WA0055.jpg', 'Libro de tapa turquesa.jpg'),
  @('IMG-20261204-WA0056.jpg', 'Misas de la Virgen Maria y Celebracion del Matrimonio.jpg'),
  @('IMG-20261204-WA0057.jpg', 'Ritual - Bautismo Matrimonio Eucaristia.jpg'),
  @('IMG-20261204-WA0058.jpg', 'Misal Romano.jpg'),
  @('IMG-20261204-WA0059.jpg', 'Celebracion de Exequias.jpg'),
  @('IMG-20261204-WA0060.jpg', 'Leccionario II.jpg'),
  @('IMG-20261204-WA0061.jpg', 'Plegarias Eucaristicas del Misal Romano.jpg'),
  @('IMG-20261204-WA0062.jpg', 'Misal Romano 2.jpg'),
  @('IMG-20261204-WA0063.jpg', 'Ritual del Bautismo de Ninos - portada interior.jpg'),
  @('IMG-20261204-WA0064.jpg', 'Evangeliario.jpg'),
  @('IMG-20261204-WA0065.jpg', 'Misa en honor de Santa Teresa de Jesus de los Andes.jpg'),
  @('IMG-20261204-WA0066.jpg', 'Leccionario I - Bendicional - Leccionario Propio de los Santos.jpg'),
  @('IMG-20261204-WA0067.jpg', 'Ritual de la Confirmacion.jpg'),
  @('IMG-20261204-WA0068.jpg', 'Pontifical Romano I y Leccionarios.jpg'),
  @('IMG-20261204-WA0069.jpg', 'Ritual del Bautismo de Ninos - Ritual de las Exequias - Roguemos al Senor.jpg')
)
foreach ($c in $cambios) {
  $origen = Join-Path $dir $c[0]
  if (Test-Path -LiteralPath $origen) {
    Rename-Item -LiteralPath $origen -NewName $c[1]
    Write-Host ('{0}  ->  {1}' -f $c[0], $c[1])
  } else {
    Write-Host ('No encontrado (quizas ya renombrado): {0}' -f $c[0]) -ForegroundColor Yellow
  }
}
Write-Host 'Listo.' -ForegroundColor Green
