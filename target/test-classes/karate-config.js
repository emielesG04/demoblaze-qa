function fn() {
  var env = karate.env || 'dev';

  var config = {
    env: env,
    baseUrl: 'https://api.demoblaze.com',

    
    encodeBase64: function(s) {
      return java.util.Base64.getEncoder().encodeToString(s.getBytes('UTF-8'));
    }
  };

  karate.configure('connectTimeout', 5000);
  karate.configure('readTimeout', 10000);
  karate.configure('ssl', true);

  return config;
}
