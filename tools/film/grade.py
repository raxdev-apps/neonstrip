import numpy as np,cv2
def grade(im):
    """film look for the view from the plane: violet night, glow of the lights, deeper colours. im: BGR 0..255. Lighter since 0.9.34: the game itself is graded now (src/world/film.js)"""
    x=(im.astype('f4')/255)[:,:,::-1]**2.2;h,w=x.shape[:2];l=x@np.array([.2126,.7152,.0722],'f4');s=x.max(2)-x.min(2)
    # the brown of the sky and its haze turns to violet and blue
    dark=np.clip(1-l/.16,0,1)*np.clip(1-s/.12,0,1);y=np.linspace(0,1,h,dtype='f4')[:,None];hz=np.exp(-((y-.42)/.16)**2)
    x=x*(1-dark[...,None]*.55)+dark[...,None]*.76*(l[...,None]*np.array([.92,.50,1.75],'f4')*.95+np.array([.0045,.0040,.0145],'f4')+hz[...,None]*np.array([.030,.006,.030],'f4'))
    b=np.maximum(x-.50,0);g=sum(k*cv2.GaussianBlur(b,(0,0),w*q) for q,k in((.004,.38),(.014,.38),(.045,.42),(.12,.45)))
    x=x*.98+g*np.array([1.15,.86,.92],'f4');x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14)*1.02;x=np.clip(x,0,1)**(1/2.2)*.96;l=(x@np.array([.2126,.7152,.0722],'f4'))[...,None];x=l+(x-l)*1.06;x=x+.02*(x*x*(3-2*x)-x)
    return (np.clip(x,0,1)*255)[:,:,::-1].astype('u1')
if __name__=='__main__':
    import sys
    for f in sys.argv[1:]: cv2.imwrite(f.replace('.jpg','_g.jpg'),grade(cv2.imread(f)),[1,95])
