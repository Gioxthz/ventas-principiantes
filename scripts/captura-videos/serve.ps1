$d=$args[0]
$l=[System.Net.HttpListener]::new(); $l.Prefixes.Add("http://localhost:8765/"); $l.Start()
while($l.IsListening){ $c=$l.GetContext(); $p=$c.Request.Url.AbsolutePath.TrimStart('/'); if($p -eq ''){$p='index.html'}
 $r=$c.Response; if($c.Request.HttpMethod -eq "POST"){ $sr=New-Object IO.StreamReader($c.Request.InputStream); $t=$sr.ReadToEnd(); $n=$c.Request.QueryString["n"]; [IO.File]::WriteAllBytes((Join-Path $d "f_$n.jpg"),[Convert]::FromBase64String(($t -split ",")[1])); $r.AddHeader("Access-Control-Allow-Origin","*"); $r.Close(); continue }; $f=Join-Path $d $p
 if(Test-Path $f){ $b=[IO.File]::ReadAllBytes($f); if($p -like '*.mp4'){$r.ContentType='video/mp4'}else{$r.ContentType='text/html'}
  $rg=$c.Request.Headers['Range']; if($rg){ $st=[int64]($rg -replace 'bytes=(\d+)-.*','$1'); $len=$b.Length-$st; $r.StatusCode=206; $r.AddHeader('Content-Range',"bytes $st-$($b.Length-1)/$($b.Length)"); $r.AddHeader('Accept-Ranges','bytes'); $r.ContentLength64=$len; $r.OutputStream.Write($b,[int]$st,[int]$len)} else { $r.AddHeader('Accept-Ranges','bytes'); $r.ContentLength64=$b.Length; $r.OutputStream.Write($b,0,$b.Length)} }
 else {$r.StatusCode=404}
 try{$r.Close()}catch{} }

