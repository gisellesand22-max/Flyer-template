import json
A=json.load(open("/home/user/Flyer-template/marca-personal/plantilla-video/src/anchos_poppins900.json"))
em=lambda t: sum(A.get(c,0.6)-0.035 for c in t)
def tam(t,mx): return min(mx,int(960/em(t)))
def g(texto,at,to,y,mx=150,pixel=False,**k):
    d={"tipo":"grande","texto":texto,"at":at,"to":to,"y":y,"tam":(min(mx,int(960/(len(texto)*0.62+0.1))) if pixel else tam(texto,mx))}
    if pixel: d["pixel"]=True
    d.update(k); return d
# ---- video 1: recordatorio de llamada (12.91 s)
cap1=[
 {"tipo":"clip","src":"pantalla_sticker.mp4","at":4.8,"to":12.9,"cx":700,"cy":1450,"w":560,"ratio":720/876},
 g("desliza",4.82,6.6,230),
 g("recordatorio",8.36,9.9,230),
 g("mañana",10.26,11.1,230),
 g("más tarde",11.16,11.85,230),
 g("1 hora",11.85,12.5,230),
 g("listo",12.46,12.9,230,pixel=True,mx=170),
]
v1={"serie":"TECH 0 DRAMA","serieColor":"blanco","titulo":["tu iphone","te puede","recordar de","regresar una llamada"],
 "tituloY":1130,"tTitulos":4.5,"duracion":12.91,"zoom":[[0,1.0],[4.5,1.0],[12.91,1.05]],"capas":cap1}
# ---- video 2: QR (23.5 s)
Y=300
cap2=[
 g("estafadores",3.54,5.0,Y),
 g("parquímetros",6.32,7.3,Y),
 g("truco útil",7.48,8.6,Y),
 g("real",8.88,9.6,Y,pixel=True,mx=190),
 g("dirección",10.4,11.9,Y),
 g("código QR",13.36,14.6,Y),
 g("link",14.68,15.35,Y,pixel=True,mx=190),
 g("verifica",15.38,17.0,Y),
 g("no entres",18.36,19.4,Y),
 g("random",19.46,20.1,Y),
 g("robar datos",20.6,22.5,Y),
 g("hackear",22.82,23.5,Y,pixel=True,mx=170),
]
v2={"serie":"TECH 0 DRAMA","serieColor":"blanco","titulo":["no escanees","QR's random"],"tituloY":1340,
 "tTitulos":4.5,"duracion":23.5,"zoom":[[0,1.0],[4.5,1.0],[23.5,1.05]],"capas":cap2}
for n,v in (("recordatorio-llamada",v1),("qr-random",v2)):
    json.dump(v,open(f"/home/user/Flyer-template/video-{n}/guion.json","w"),ensure_ascii=False,indent=1)
print([ (c["texto"],c["tam"]) for c in cap2])
