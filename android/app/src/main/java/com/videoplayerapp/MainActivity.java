package com.videoplayerapp;

import com.facebook.react.ReactActivity;
import com.google.android.gms.cast.framework.CastContext;

public class MainActivity extends ReactActivity {

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  @Override
  protected String getMainComponentName() {
    return "VideoPlayerApp";
  }

  @Override
  protected void onStart() {
    super.onStart();
    try {
      CastContext.getSharedInstance(this);
    } catch (Exception e) {
      // Cast context not available, handle gracefully
    }
  }
}
