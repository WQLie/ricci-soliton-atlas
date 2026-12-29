/* At lambda=1/2 take F = R + |grad f|^2, so that F agrees with the
 * potential up to a constant and Theta=(4 pi)^(-n/2) int exp(-F).
 * The normalization matters for density but not for spectrum.
 * For sources, see the links in the density rows and the Conventions page.
 */
window.ShrinkerValues=(()=>{
  const log=Math.log,exp=Math.exp,pi=Math.PI,s=Math.SQRT2;
  function bccd(){
    // Integrate y from max(-1,-1-x) to infinity, then x from -1 to 1.
    // J(a)=exp(2a)(1-exp(-a))/a^2 and d/da log J = 0 at the minimizer.
    let lo=0.3,hi=1;
    for(let i=0;i<52;i++){
      const a=(lo+hi)/2;
      if(2+1/Math.expm1(a)-2/a>0)hi=a;
      else lo=a;
    }
    const a=(lo+hi)/2;
    return {a,density:exp(2*a-2)*(-Math.expm1(-a))/(a*a),meanR:a*a*exp(a)/Math.expm1(a)**2};
  }
  function cylinder(k){
    // Surface area of the unit k-sphere via the even / odd recurrence.
    let logArea=k%2?log(2*pi):log(2);
    for(let i=2+k%2;i<=k;i+=2)logArea+=log(2*pi/(i-1));
    return exp(logArea+k/2*(log((k-1)/(2*pi))-1));
  }
  const fixed={SH01:{density:1,rMax:0,meanR:0},
    SH03:Toric.compute('koiso-cao'), SH04:Toric.compute('wang-zhu'),
    SH05:{density:(1+s)*exp(s-2)/2,rMax:2-s,meanR:2/(1+s)**2},SH06:bccd()};
  function values(id,k){
    const v=id==='SH02'&&Number.isInteger(k)&&k>=2&&k<=10000?
      {density:cylinder(k),k,rMax:k/2,meanR:k/2}:fixed[id];
    return v?{...v,nu:log(v.density)}:null;
  }
  function choose(n,r){
    if(r>n||r<0)return 0;
    let a=1;
    for(let i=1;i<=Math.min(r,n-r);i++)a=a*(n+1-i)/i;
    return Math.round(a);
  }
  function mode(n,k,l,j){
    // The two dimensions below refer to direct factors, not to multiplicities
    // of an eigenvalue shared by several distinct pairs (l,j).
    const v=k?l*(l+k-1)/(2*(k-1)):0;
    return {eigenvalue:j/2+v,
      dimension:choose(n-k+j-1,j)*(k?choose(k+l,l)-choose(k+l-2,l-2):1)};
  }
  return {values,mode};
})();
